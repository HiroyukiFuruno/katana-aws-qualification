# identity-access final12 自己完結性レビュー

実施日: 2026-12-16
対象clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
branch: release/fundamentals-completion-20261216
asset SHA-256: `03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830`
contentHash: `54b74d10a60ad95db40b93382ae1d45f68b8a37db23dc1773dd50ce2a7a2151e` / contentVersion: `d29654c5e1f1e93f75140001d8c97373546992d6f97be1c090ce781574bda6eb`

## 判定
### fund-iam-101 — PASS
- revision: `4`; correct: `A`; requiredChoices: `1`
- prompt: S3操作を要求する主体について、認証の説明として正しいものを1つ選んでください。
- choices/explanation:
  - `A` アクセスを要求する主体が誰かを確認する。 → 認証は主体の確認です。
  - `B` S3オブジェクトへの操作を許可する。 → 操作許可は認可の判断です。
  - `C` 保存データを暗号化する。 → 暗号化はデータ保護の手段です。
- joined learning.reason: 認証は主体の確認です。
- joined learning.concept: 認証は誰か、認可は何をできるか。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-102 — PASS
- revision: `4`; correct: `B`; requiredChoices: `1`
- prompt: 運用担当者はAWSにサインインできましたが、対象のS3バケットに対するGetObjectはAccessDeniedを返します。最初に確認する段階を1つ選んでください。
- choices/explanation:
  - `A` パスワード入力画面だけを調べる。 → サインイン成功後なので、認可評価を確認します。
  - `B` 要求アクション、対象リソース、適用ポリシーを確認する。 → 認可で必要な操作と対象を具体化します。
  - `C` S3をEBSへ変更する。 → サービス変更は拒否原因の特定ではありません。
- joined learning.reason: 認可で必要な操作と対象を具体化します。
- joined learning.concept: 認証は誰か、認可は何をできるか。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-103 — PASS
- revision: `4`; correct: `A`; requiredChoices: `1`
- prompt: コンソールログインにMFAを必須にしました。S3操作の権限について正しい説明を1つ選んでください。
- choices/explanation:
  - `A` 主体の確認は強化されるが、S3操作の許可はポリシーで別に管理する。 → MFAは認証を強化し、認可ポリシーを置き換えません。
  - `B` MFAを通れば全バケットを読み書きできる。 → 認証成功は全リソースへの許可を意味しません。
  - `C` MFAを設定したのでリソースベースのポリシーは不要になる。 → 認証と認可は別の管理です。
- joined learning.reason: MFAは認証を強化し、認可ポリシーを置き換えません。
- joined learning.concept: 認証は誰か、認可は何をできるか。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-104 — PASS
- revision: `4`; correct: `B`; requiredChoices: `1`
- prompt: IAMロールの説明として誤っているものを1つ選んでください。
- choices/explanation:
  - `A` 引き受けた主体に権限を与えるIAM identityである。 → ロールには権限ポリシーを関連付けます。
  - `B` 長期パスワードと長期アクセスキーを必ず持つ。 → ロール引受けでは通常STSの一時認証情報を使います。
  - `C` EC2などのAWSサービスが引き受けられる。 → サービスを信頼するロールを設定できます。
- joined learning.reason: ロール引受けでは通常STSの一時認証情報を使います。
- joined learning.concept: プリンシパルは人に限らず、実行中アプリも含む。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-105 — PASS
- revision: `4`; correct: `C`; requiredChoices: `1`
- prompt: EC2上のアプリがS3 バケットの特定のプレフィックスに結果を書き込みます。権限の渡し方として誤っているものを1つ選んでください。
- choices/explanation:
  - `A` 必要なS3操作だけを持つロールをEC2へ関連付ける。 → 実行主体へ必要最小限の権限を渡します。
  - `B` アプリはロールから一時認証情報を取得して使う。 → 長期キーを配布せずにAWS操作できます。
  - `C` 長期アクセスキーをソースコードへ直接書く。 → 漏えいと失効管理のリスクがあるため避けます。
- joined learning.reason: 漏えいと失効管理のリスクがあるため避けます。
- joined learning.concept: プリンシパルは人に限らず、実行中アプリも含む。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-106 — PASS
- revision: `4`; correct: `A`; requiredChoices: `1`
- prompt: 人のコンソール操作とEC2アプリの操作主体について、誤っている説明を1つ選んでください。
- choices/explanation:
  - `A` プリンシパルは人にだけ存在し、EC2上のアプリには存在しない。 → アプリもロールの認証情報で要求を送る主体です。
  - `B` 操作する主体を特定してから権限を与える。 → 主体を曖昧にせず認可を設計します。
  - `C` 人とアプリで同じ長期キーを共有しない。 → 主体の分離と追跡が必要です。
- joined learning.reason: アプリもロールの認証情報で要求を送る主体です。
- joined learning.concept: プリンシパルは人に限らず、実行中アプリも含む。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-107 — PASS
- revision: `4`; correct: `A,D`; requiredChoices: `2`
- prompt: IAMポリシー評価について正しいものを2つ選んでください。
- choices/explanation:
  - `A` 適用される明示的な拒否はAllowより優先する。 → 明示的な拒否がある要求は拒否されます。
  - `B` Allowを1つ見つけたら他のポリシーは不要である。 → Denyや上限、条件も評価します。
  - `C` ポリシーはリソースと無関係である。 → リソースは許可対象の重要な評価要素です。
  - `D` 調査では呼び出し元、実行した操作、対象リソースを特定する。 → 要求を固定すると適用ポリシーを追えます。
- joined learning.reason: 明示的な拒否がある要求は拒否されます。 要求を固定すると適用ポリシーを追えます。
- joined learning.concept: Allow単独で実効権限を決めない。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-108 — PASS
- revision: `4`; correct: `B,E`; requiredChoices: `2`
- prompt: AllowがあるのにS3読み取りが拒否されました。正しい調査を2つ選んでください。
- choices/explanation:
  - `A` 対象を確認せず管理者権限を付ける。 → 原因を隠し過剰権限を作ります。
  - `B` 要求アクションとリソースがAllowに一致するか確認する。 → 対象不一致を切り分けます。
  - `C` S3を削除して作り直す。 → 拒否の評価原因を確認していません。
  - `D` 認証済みならDenyを無視する。 → 認証成功でも明示的な拒否は適用されます。
  - `E` リソースベースのポリシーの明示的な拒否と条件を確認する。 → Allow以外の適用条件を確認します。
- joined learning.reason: 対象不一致を切り分けます。 Allow以外の適用条件を確認します。
- joined learning.concept: Allow単独で実効権限を決めない。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-109 — PASS
- revision: `4`; correct: `A,C`; requiredChoices: `2`
- prompt: 同じS3対象へのGetObject Allowと明示的な拒否が適用されます。正しい判断を2つ選んでください。
- choices/explanation:
  - `A` そのGetObject操作は拒否される。 → 適用される明示的な拒否がAllowより優先します。
  - `B` Allowがあるため必ず成功する。 → Denyを無視できません。
  - `C` Denyを生むポリシーと条件を調べる。 → 拒否の責務と範囲を特定します。
  - `D` 認証をやり直せばDenyは消える。 → 認証のやり直しはポリシーを変えません。
- joined learning.reason: 適用される明示的な拒否がAllowより優先します。 拒否の責務と範囲を特定します。
- joined learning.concept: Allow単独で実効権限を決めない。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-110 — PASS
- revision: `4`; correct: `B,D`; requiredChoices: `2`
- prompt: 運用担当者は、毎日実行するCSV取り込みジョブが、入力先からファイルを読み、処理結果だけを書けるようにします。最小権限を満たす設計として誤っているものを2つ選んでください。
- choices/explanation:
  - `A` 必要なアクションと入力・出力リソースを具体化する。 → 要件を権限へ落とし込みます。
  - `B` 動作確認のため全リソースへの管理者権限を渡す。 → 必要範囲を超える過剰権限です。
  - `C` ジョブ主体に必要なロールだけを割り当てる。 → 主体ごとに権限を分離します。
  - `D` 一つの長期アクセスキーを全員と全アプリで共有する。 → 主体の追跡と失効ができません。
  - `E` 実際の利用を見て権限を見直す。 → 未使用権限を縮小できます。
- joined learning.reason: 必要範囲を超える過剰権限です。 主体の追跡と失効ができません。
- joined learning.concept: 操作、対象、条件、期間を絞る。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-111 — PASS
- revision: `4`; correct: `A,E`; requiredChoices: `2`
- prompt: 開発担当者は、CSV取り込みジョブに、S3の入力バケットにあるCSVの読み取りと、出力バケットへの結果の書き込みだけを許可します。権限の付与方法として誤っているものを2つ選んでください。
- choices/explanation:
  - `A` 全バケットへの削除を常に許可する。 → 必要な対象とアクションへ絞るべきです。
  - `B` 入力と出力に使うS3バケットとプレフィックスを特定する。 → 対象リソースを限定します。
  - `C` ジョブ用ロールに必要な操作だけを与える。 → 最小権限に沿います。
  - `D` 一時認証情報を使えるロールを検討する。 → 長期キーの配布を避けます。
  - `E` 開発者個人のアクセスキーをジョブ設定へコピーする。 → 個人キー共有は追跡と失効を損ねます。
- joined learning.reason: 必要な対象とアクションへ絞るべきです。 個人キー共有は追跡と失効を損ねます。
- joined learning.concept: 操作、対象、条件、期間を絞る。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

### fund-iam-112 — PASS
- revision: `4`; correct: `C,D`; requiredChoices: `2`
- prompt: 購入処理を追加する開発担当者は、注文情報を保存する処理と、注文内容を参照する監査用の処理を別々に実行します。両方に権限を設計する際、誤っている方針を2つ選んでください。
- choices/explanation:
  - `A` 処理が行うアクションと対象リソースを洗い出す。 → 必要権限の根拠になります。
  - `B` 実行主体ごとにロールを分ける。 → 主体を分離し追跡できます。
  - `C` 障害調査を避けるため全操作を許可する。 → 過剰権限で影響範囲を広げます。
  - `D` 期限のない長期キーを共通設定に置く。 → 漏えい時の影響と失効管理の問題になります。
  - `E` Denyと条件を含め実際のアクセスを検証する。 → 実効権限を確認できます。
- joined learning.reason: 過剰権限で影響範囲を広げます。 漏えい時の影響と失効管理の問題になります。
- joined learning.concept: 操作、対象、条件、期間を絞る。
- 対象・前提・要求: promptが主体、認証/認可、resource、policy条件、最小権限などの対象と条件を明示し、choices解説とlearningが正誤理由を補完。

## 実表示経路
`LessonAssessment.tsx` は各choice.explanationを表示し、`LearningNotes.tsx` は結合済みlearning.reason/conceptと選択肢フィードバックを表示する。content.jsonの12 IDにlearningを確認した。

## 結論
12問すべて、設問単独で対象・前提・要求が分かり、choice解説とlearning結合後の説明も存在する。問題・翻訳・tracked filesは変更していない。
