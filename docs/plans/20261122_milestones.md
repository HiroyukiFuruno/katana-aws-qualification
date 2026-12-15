# #60 資格取得目標・学習予定

> 2026-12-15 更新: Facebook SSO は廃案。以下の Facebook に関する記述は当時の計画・経緯であり、現行の対象ではない。

関連: [Issue #60](https://github.com/HiroyukiFuruno/katana-aws-qualification/issues/60)。ユーザーの最新指示により、#59の公開後、Facebookより優先する。#59はPR113で公開・Close済み。根拠となる現行調査は `test-results/site-preferences/milestones-design-audit.md`。

## 利用者のフロー

現状は学習・模試の実績をダッシュボードで振り返る。今回、そこから「次の資格取得目標を登録→学習・模試・本番試験の予定を登録→予定を確認して学習へ進む」までつなぐ。

| 対象 | 今回の到達点 |
| --- | --- |
| 取得目標 | 実在する資格IDと取得目標日を登録・編集・削除。複数資格を扱う |
| 予定 | 学習・模擬試験・本番試験の名称と日付、必要なら時刻を登録・編集・削除 |
| 確認 | 次の予定、取得目標日、残り期間を一覧と月カレンダーで表示 |
| ダッシュボード | 既存のウィジェット追加・表示・配置へ統合。配置と予定を別の正本にする |
| 学習へ戻る | 予定の資格から既存の学習・模試へ移動する |
| 実績との境界 | 日付経過で完了・受験・合格にしない。本番の取得記録は既存の本人による取得資格編集へ案内する |

## 最小の保存・画面境界

- 所有者は既存のAuth UID。本人限定RPCとRLSを使い、UIDをリクエスト引数にしない。別アカウント統合やCookie移行を前提にしない。
- 予定は専用の `certification_milestones` 一表に保存する。種別はtarget/study/mock_exam/exam、資格ID、名称、日付のみ又はUTC日時、本人が操作する完了フラグ、改訂を扱う。既存の学習イベント・模試結果・取得資格・dashboard_settingsへ予定そのものを埋め込まない。
- 取得目標は資格ごとに1件、学習・模試・本番の予定は同じ資格IDで関連付ける。目標日の削除で、その資格の予定を自動削除しないことを画面で説明する。
- 学習・模試・本番の完了は本人のチェック操作による自己申告とする。予定の完了は回答実績・模試得点・取得資格へ変換しない。targetに完了フラグを設けず、取得資格は既存の編集画面へ案内する。
- DBの行単位改訂で競合を拒否する。作成再送の重複、更新の結果不明、削除・取消し、所有者切替時の古い応答を実装前に契約化する。通信失敗を保存成功にしない。
- 学習リセットは予定を消さず、退会では本人の予定をcascade削除する。表示設定のリセットとも分ける。
- 会員の予定をクラウドへ保存して別端末で復元する。ゲストの学習・既存ダッシュボードを維持し、予定のための新しいゲスト保存や引継ぎは追加しない。
- 新規の既定配置とリセットには予定ウィジェットを含める。既存の保存済み配置を自動書換えせず、既存の追加操作から予定ウィジェットを選べるようにする。
- 種別は色に加えて文字ラベルを使い、カレンダーと同じ予定を一覧からも操作できる。スマホで横はみ出しを起こさず、キーボードで登録・編集・削除できる。
- 外部予約、課金、カレンダー同期、通知、別アカウントの統合は追加しない。

## 日付・時刻

- 取得目標日と終日予定は日付文字列として保存し、UTC変換で別日にしない。
- 時刻付き予定はUTCの瞬間として保存し、既存ダッシュボードのIANA timezoneで表示する。予定専用の表示timezone設定は増やさない。
- 時刻入力は端末のIANA timezoneを明示して行う。夏時間で存在しない時刻は、変換後の年月日時分の不一致を検出して拒否する。重複時刻はECMAScript Dateと同じ先の瞬間を採用する。表示はダッシュボードtimezoneであり、入力timezoneとの違いを明示する。固定入力と実browser contextのtimezoneで検査する。
- 残り日数・今日・過去の判定は表示timezoneの暦日を基準にする。経過したことを実施済みと扱わない。

## 保存契約

- 主キーは `(user_id, id)`、idは新規操作時に一度発行するUUID。同じ作成操作の再送では同じidを使う。削除後は同じ作成操作の遅延再送も拒否する。
- `list_certification_milestones(p_expected_generation)` は本人の配列を返す。各行は `id/certificationId/kind/title/plannedOn/plannedAt/completed/revision` の8項目だけ。
- `save_certification_milestone(p_id,p_certification_id,p_kind,p_title,p_planned_on,p_planned_at,p_completed,p_expected_revision,p_expected_generation)` は保存した行を返す。初回expected_revisionはnullでrevision0、更新は既存改訂とのCAS。同じpayload再送は改訂を増やさない。異なるpayloadの古い改訂はPT412、古い学習世代はPT409。
- `delete_certification_milestone(p_id,p_expected_revision,p_expected_generation)` は本人の行だけをCAS削除しtrueを返す。予定の6項目を消去し、同じ表にID・所有者・改訂・削除日時だけを残す。既に削除済みの再送はtrue、別の改訂が存在すればPT412。存在しないIDの削除も最小の削除記録を作り、作成との競合を同じ主キーで直列化する。
- 削除済み行はRLSとlistから除外し、saveはPT412で拒否する。削除記録も退会時にcascade削除する。別の所有者モデル、再送キュー、別の削除記録テーブルは作らない。
- 名称はtrim済み1〜120文字、資格IDは現行catalogのID、種別は上記4値、completedはboolean。targetは日付のみ・completed=false。予定は有効な日付又は時刻のどちらか一方。SQLとclientの検証を固定入力で照合する。
- 開始時の適用済み17件を維持し、`202611220006_certification_milestones.sql` と `202611220007_milestone_dashboard.sql` を追加した。既存配置や改訂を上書きせず、新kind/表示方式を許可する。
- 既存dashboard servicesへ本人用repositoryを接続する。予定読取・改訂・エラーは回答集計と分ける。新たな所有者・汎用同期モデルは作らない。
- 予定ウィジェットには資格の絞り込みとtimezoneだけを適用し、回答期間・カテゴリ・回答形式などの統計フィルターは適用しないことを表示する。月カレンダーと一覧を切り替えられるようにする。

## 実施単位

1. 本人限定の保存基盤と実DB契約検査を小さいPRで導入する。これだけでIssue60をCloseしない。
2. 予定の編集画面・ダッシュボード連携・全言語・日時の検査を追加し、機能全体を公開してCloseする。

## 検証・公開の完了条件

- [x] 取得目標と3種予定の登録・編集・削除、資格間の表示、次の予定・目標日・残り期間を固定入力で検証する。
- [x] 日付のみ、時刻付き、今日・過去・未来、日跨ぎ、IANA timezoneとDSTを検証する。
- [x] 実Auth/DBの2ユーザーと別browser contextで、永続化、復元、RLS、所有者切替、保存失敗・再送・競合を検証する。
- [x] 予定を実績へ誤集計せず、学習・模試への遷移と取消し・削除時の整合を検証する。
- [x] ウィジェットの追加・表示・配置、全10言語、両テーマ、mobile、keyboard、文字ラベルと代替一覧を検証する。
- [x] 既存check・150行・重複・依存ゲートを維持する。IT/E2EのMock・固定待機・timeout延長を追加しない。
- [x] Draft→review回収・修正・reply/resolve→P0/P1ゼロ→Ready→実required設定確認→通常merge→DB適用→公開source確認まで完了する。
- [x] 正式証跡を保存し、今回使い終わった再生成可能な検証用コピー・出力は削除する。
- [/] PR114のP2: 作成→削除→同じ作成要求の遅延再送で復活しない。未知IDの削除との競合、他人と同じID、削除後payload消去・非表示も実DBで検証する。

本人の試験申込み・受験・実機確認をClose条件には含めない。Facebookの外部設定待ちで本Issueを止めない。

## 公開前の翻訳監査

- [/] 8ロケールの新規54キーが英語コピーだったP1を修正。既存802値を保持し、432値を翻訳・意味確認した。キー/placeholder一致だけを翻訳完了と扱わない。
- [/] 通常のcheck-localesへ英語文章コピー検出を接続。公式名称・自然に同綴となる短語は保持し、未翻訳の英語文章を拒否する。修正前実辞書8ロケールの拒否と、検出前RED→検出後GREENを記録した。
- [x] 実際の最終翻訳文で10ロケール×両テーマのmobile操作を再検証して公開する。

- [/] PR115 P2: 別端末で登録された重複時刻の後半UTCを、日時未変更の名称/完了編集で維持する。実UTC/NY browserで修正前の1時間ずれを再現済み。
- [/] 過去のfoundation検査は現行dashboard defaultsへ結合せず、003契約の固定fixtureで12 owner table全行維持を検査する。

## 公開完了（2026-11-23 JST）

- [Issue60](https://github.com/HiroyukiFuruno/katana-aws-qualification/issues/60) は担当範囲の実装・自動検証・公開を完了してClose。保存基盤はPR114、画面と設定はPR115。公開版は `bdf3bd6148bb9b1020febe0f8cdd9c1af97b0e84`、tree `7d41359b8239a596457ec1ffda6078c6d0459ff4`。
- [本番ダッシュボード](https://kaq.katana-projects.org/ja/dashboard/) の「学習の予定」で利用できる。既存配置を保存済みの場合は設定から「資格取得目標と予定」を追加する。
- 全check975、型、実browserは既存192と最終18の210シナリオを記録した検査で成功。最終18は全10言語の実翻訳・両テーマの375/390px、CRUD/復元/失敗/競合/実DBロック中のowner切替、DST/UTC保持、遷移/配置/keyboardを含みskip/flaky0。英語文章コピーは通常のlocale検査で拒否し、旧実辞書8ロケールの拒否とRED→GREENを確認。
- 実GoTrue/PostgRESTのPG17/18でデータ契約と過去foundationを検証。本番は全19migrationのsource hash/ACL、calendar/table許可と不正override拒否を確認。最終headの補助CIも8/8成功。
- deployment `dpl_BbZ1RbAiRAGgZ2rGwou25LjcPKR5` はREADY。公開先のcommit/tree、新bundle、全10言語のcanonical dashboardと関連3URLのHTTP200、日本語/ドイツ語390pxの導線・theme・横はみ出しなしを確認。会員CRUD/所有者境界は実サービスによるローカル検査で確認した。
- 正式証跡は `test-results/milestones/ui-final-verified-summary.json`、`production-dashboard-applied-verified.json`、`production-ui-publication-verified.json`、`production-public-browser-verified.json`、`publication-state.json` に保持。使用済みの検証/公開用コピーはsource/rawのSHA照合後に削除済み。本人実機待ちはClose条件に含めない。
