# 学習計画と外部カレンダーの連携設計

対象は #167。Google カレンダーの登録は #168、Outlook 予定表の登録は #169。利用者は保存した学習計画から予定と登録先を選び、日時を確認して登録する。認可が利用できない場合も、ファイルの書き出しで予定を持ち出せる。

## 認可とアカウントの境界

| 項目 | 共通 | Google カレンダー | Outlook 予定表 |
| --- | --- | --- | --- |
| 同意 | KAQにログインした状態で専用の同意を開始する。外部アカウントと登録先を確認してから接続する | 本人所有の予定表。`calendar.calendarlist.readonly` と `calendar.events.owned`、本人識別用の `openid` | 個人と組織のアカウントを候補に、実テナントで確認した種別を公開する。委任された `Calendars.ReadWrite` と `openid`、`offline_access` |
| 登録先 | 使える予定表を取り直し、利用者が選択したIDを接続に紐付ける | 一覧から `accessRole: owner` を確認 | 対象の予定表が編集可能かを確認 |
| イベント | 出席者、会議招待、学習履歴を付けず、タイトルと日時、教材へのリンクを登録する | 終日は `start.date`、翌日を `end.date` に設定。時刻付きは日時とタイムゾーンを指定 | 終日イベントは、利用者が登録先の設定と照合したタイムゾーンの午前0時から翌日午前0時まで。確認画面の初期値は端末のタイムゾーン。時刻付きは予定表が受け付けるゾーンで登録 |

Google の権限と予定作成は公式仕様で確認した。Microsoft は委任された権限で、ログインした外部アカウントの予定表を操作する。 [Google のスコープ](https://developers.google.com/workspace/calendar/api/auth?hl=ja) [Google の予定作成](https://developers.google.com/workspace/calendar/api/guides/create-events?hl=ja) [Microsoft の予定表一覧](https://learn.microsoft.com/ja-jp/graph/api/user-list-calendars?view=graph-rest-1.0) [Microsoft の予定作成](https://learn.microsoft.com/ja-jp/graph/api/user-post-events?view=graph-rest-1.0)

1. KAQの認証済みリクエストを受けたサーバーが、開始時の会員・セッション・プロバイダー・有効期限に結び付けて認可を開始する。state と PKCE の値は推測できないものを作る。state のハッシュ、暗号化した verifier、OIDC nonce を期限付きで保存する。
2. コールバックは固定のHTTPS URLで受け、プロバイダー、state、有効期限を検証して、state を一度だけ消費する。コードを交換し、IDトークンの署名、issuer、audience、nonceを検証する。戻り先はアプリが定義する言語別の学習計画URLから選ぶ。
3. 認可結果の確定を、開始したKAQ会員と同じセッションから再度認証されたリクエストに限る。会員の切替や期限切れでは保存前の認可結果を破棄する。外部アカウントを変更するときは新しい同意を行う。
4. refresh token はサーバーだけが読める領域へ暗号化して保存する。期限の更新は接続ごとに排他し、新しいトークンで置き換える。認可途中のデータは期限を過ぎたら破棄する。利用者には外部アカウントの接続状態と予定表だけを返す。トークンや認可コード、個人が入力した予定データのログを抑止する。

[Google のウェブサーバー認可](https://developers.google.com/identity/protocols/oauth2/web-server?hl=ja) [Microsoft の認可コードと PKCE](https://learn.microsoft.com/ja-jp/entra/identity-platform/v2-oauth2-auth-code-flow)

Google の認可開始では `access_type=offline` を指定する。初回接続またはローカルの更新トークンを削除した後の再接続では `prompt=consent` を指定し、更新トークンを取得してから接続を確定する。Google 側に以前の許可が残っている場合も同じ条件で扱う。取得できなければ再認可が必要な状態を返す。 [Google の更新トークン](https://developers.google.com/identity/protocols/oauth2/web-server?hl=ja)

Supabase Edge Function が認可の開始と戻り先、確定、予定表一覧、登録と解除を扱う。認可の一時情報、接続、予定ごとの登録結果を別のDBレコードに保存する。既存の会員認証で操作の所有者を確定し、接続情報と登録結果を参照できる範囲を会員自身に限定する。接続処理の共通部分が状態と再送を扱い、Google と Microsoft の実装にはプロバイダー固有のAPI操作を持たせる。

## 予定登録と再送

- 送信前に、開始時に確認した学習計画のrevisionと選択した予定IDをサーバーで照合する。日時は保存済みの予定日と指定された時刻から計算し、画面に結果を表示する。データが更新されていたら、最新の内容を開いて再度確認する。
- 登録先を選んだときの接続も送信前に照合する。外部アカウントを切り替えた場合はもう一度登録先を選び、同じ名前の予定表でも別の外部アカウントの登録結果を使わない。
- カレンダーへの送信前に、会員、接続、登録先、資格、予定の種類とIDから作成したキーと状態を永続化する。同じ予定への並行リクエストを同じ行に集約し、送信の結果を予定ごとに記録する。
- Google は許可文字に適合する安定したイベントIDを送る。応答が届かなかった後も同じIDを用い、同一の予定を特定できるメタデータを照合して結果を回収する。同じ外部アカウントで再認可した場合は、新しい接続で予定を照会する。照会中に接続が変わった場合は結果を保存しない。
- Microsoft は予定ごとに固定した `transactionId` を送り、返ったイベントIDを保存する。作成結果が不明の場合は固定IDでの再送を制限し、確認が済むまで新しいIDで送らない。
- 一部だけ失敗した場合は該当の予定と理由を表示する。完了した予定を除いて再送する。429では `Retry-After` に従う。失効・同意拒否・権限不足・予定表の消失を区別し、それぞれ接続または登録先を見直せるようにする。
- 時刻付きと終日の計算をファイル書き出しと揃える。日付変更、日付をまたぐ所要時間、夏時間の切替、プロバイダーが受け付けるゾーンを検証する。

[Google のイベントID](https://developers.google.com/workspace/calendar/api/v3/reference/events/insert?hl=ja) [Microsoft の再試行制御](https://learn.microsoft.com/ja-jp/graph/throttling) [Microsoft の event](https://learn.microsoft.com/ja-jp/graph/api/resources/event?view=graph-rest-1.0)

## 接続解除と登録済みの予定

- 接続を解除すると、その接続の新規送信を止め、保存したトークンを削除する。プロバイダー側の権限解除手順を表示する。
- トークンの自動更新後も同じ接続を解除できる。再認可や別画面での解除によって接続が変わっていた場合は、最新の連携状況を表示し、操作は利用者が改めて選ぶ。
- 連携データの削除では、トークンに加えて予定との関連を削除する。カレンダーに残った予定は利用者が確認して管理する。KAQアカウント消去では、会員に属する一時認可・接続・関連も消去する。
- Google ではログイン用OAuth認可と予定登録用の認可を運用でも分ける。プロバイダーの権限取消しが同じプロジェクト内の他の許可へ及ぶ条件を公開前に確認する。

[Google の OAuth 運用](https://developers.google.com/identity/protocols/oauth2/resources/best-practices?hl=ja) [Microsoft の refresh token](https://learn.microsoft.com/ja-jp/entra/identity-platform/refresh-tokens)

## 実装・公開・検証

| 対象 | 担当と確認 |
| --- | --- |
| アプリ側 | オーナーの分離、state の一回使用、権限不足、失効、会員切替、並行処理、タイムゾーン、途中失敗と再送をローカルの実認証・実DBと自動検査で確認する |
| Googleの開発用設定 | プロジェクトを管理できる担当が Calendar API、同意画面、テストユーザー、専用OAuthクライアントとコールバックを設定する。開発用アカウントで実イベントと重複防止を確認する |
| Microsoftの開発用設定 | テナントを管理できる担当がアプリ登録、対応する個人・組織アカウント、同意範囲、コールバックを設定する。実イベントを登録し、終日の扱いと重複防止を確認する |
| 公開 | 開発用アカウントで登録経路を検証し、公開環境の同意設定を確認する。プロバイダーの審査や運営者権限が必要な設定は担当と確認時期を分けて追跡する |

確認時点でリポジトリにある Supabase Edge Function はアカウント削除用。Vercelの参照できる変数名にはGoogleとMicrosoftのログイン用フラグがあった。Google Cloud CLI は登録済みの認証を更新できず、開発用プロジェクトを取得できなかった。Microsoftの開発用テナントと予定登録用クライアントの有無は確認できていない。両社への実イベント登録は未実施。 運営者の準備は #193 で別に管理する。

[Google の同意設定とテストユーザー](https://support.google.com/cloud/answer/15549945?hl=ja) [Microsoft のアプリ登録](https://learn.microsoft.com/ja-jp/graph/auth-register-app-v2)
