# release-rollback final12 Japanese self-contained review (2026-12-16)

clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
asset: public/fundamentals/delivery/release-rollback.json
asset SHA-256: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
unit: fundamentals.release-rollback
contentVersion: 1a656870fd99c816f897335d60d51e2854381710405e8648851e821066b32449

対象は現行日本語 delivery の finalQuestions 12件。各IDについて prompt、全choices[].text、全choices[].explanation、correct、requiredChoices、selectionPolarity、および public/fundamentals/content.json の同一IDにある learning.concept/reason を直接実読し、対象・前提・要求が単独で分かるか判定した。

## fund-release-001
- revision: 2
- correct: A
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- learning.concept: タスクの置き換えと、利用者のトラフィックを送る先の切り替えを区別します。
- learning.reason: 最初の公開範囲を限定したまま、更新版の結果を確認できます。
- judgment: PASS: prompt names payment API, partial traffic to updated version, and result validation; A defines canary, B/C are explicit deployment-strategy errors. Learning distinguishes task replacement from traffic switching.
## fund-release-002
- revision: 2
- correct: C
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- learning.concept: タスクの置き換えと、利用者のトラフィックを送る先の切り替えを区別します。
- learning.reason: トラフィックを戻す操作はデータを変更しません。
- judgment: PASS: prompt names current and updated environments plus traffic cutover; C is the explicit false claim that traffic rollback reverses shared data. Learning states traffic switching does not mutate data.
## fund-release-003
- revision: 2
- correct: A, D
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 5
- source: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- learning.concept: タスクの置き換えと、利用者のトラフィックを送る先の切り替えを区別します。
- learning.reason: 影響を限定できる方式を選ぶための条件です。 環境を切り替える方式の実現性を判断できます。
- judgment: PASS: prompt states temporary extra capacity and impact limitation for a faulty feature; A (initial traffic ratio) and D (capacity/rollback plan) directly answer, B/C/E are explicit unsafe choices. Learning captures both conditions.
## fund-release-004
- revision: 3
- correct: A, C
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- learning.concept: 監視項目、観測時間、中止条件を公開前に決めます。
- learning.reason: メトリクスをどう判断するかを事前に揃えられます。 同じ操作の差を見られ、全体平均だけでは更新版の失敗を見落としにくくなります。
- judgment: PASS: prompt identifies partial production exposure and early anomaly detection; A (observation/error thresholds) and C (comparison metrics) are concrete preconditions. Learning names monitoring, window, and abort criteria.
## fund-release-005
- revision: 3
- correct: B, C
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- learning.concept: カナリア公開では、更新版と以前の版の結果を分けて計測します。
- learning.reason: 更新版の注文完了率が取得できない間は、公開を拡大する条件を満たしたか判断できません。
- judgment: PASS: prompt gives 5% canary traffic, confirmed updated-version logs, missing updated completion-rate metric, and expansion threshold; B/C are explicitly invalid inferences, A is the safe action. Learning states expansion cannot be judged without separated metrics.
## fund-release-006
- revision: 2
- correct: B, E
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 5
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- learning.concept: 監視項目、観測時間、中止条件を公開前に決めます。
- learning.reason: 一部に限った失敗を全体平均では捉えられません。 失敗を集計から除外すると利用者への影響が見えなくなります。
- judgment: PASS: prompt identifies updated-version-only delivery-registration failures hidden by stable overall latency; B (trust overall average) and E (exclude failures) are explicit false judgments, while A/C/D define correct observation/stop/recovery actions. Learning covers per-version metrics and abort criteria.
## fund-release-007
- revision: 2
- correct: A
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- learning.concept: 以前の版を適用する前に、データと依存先との互換性を調べます。
- learning.reason: 以前の実行構成へ戻す操作です。
- judgment: PASS: prompt states updated version failed and old version can read current data; A directly defines rollback as redeploying the old application, B/C are explicit non-rollback actions. Learning adds compatibility check before applying old version.
## fund-release-008
- revision: 3
- correct: C
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- learning.concept: 以前の版を適用する前に、データと依存先との互換性を調べます。
- learning.reason: トラフィックを戻す操作で保存済みデータは復元されません。
- judgment: PASS: prompt explicitly states updated version wrote reservations unreadable by old version and requires preserving saved data; C is the false assumption that traffic rollback restores data, while A/B address impact and compatibility. Learning distinguishes traffic rollback from data restoration.
## fund-release-009
- revision: 2
- correct: A, D
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 5
- source: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- learning.concept: 以前の版を適用する前に、データと依存先との互換性を調べます。
- learning.reason: 業務で必要な操作が戻ったことを確認できます。 デプロイの切り戻しがデータに及ぼす範囲を確認できます。
- judgment: PASS: prompt identifies pricing anomaly, rollback to old version, and asks two impact-recovery checks; A (business operation success) and D (affected/reprocess orders) are concrete, B/C/E are explicit unsafe conclusions/actions. Learning covers both service and data impact.
## fund-release-010
- revision: 2
- correct: A
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- learning.concept: 先に追加・移行し、以前の版が不要になってから古い構造を取り除きます。
- learning.reason: 新旧のアプリケーションが同時に動いてもデータを扱えます。
- judgment: PASS: prompt names concurrent old/new versions and a member-data column rename; A is the expand/compatibility-safe procedure, B/C are explicit destructive migration errors. Learning states add/migrate first and remove old structure later.
## fund-release-011
- revision: 3
- correct: B
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- learning.concept: 復元先へ切り替える前に、復元時点より後の変更を確認し、保持する方法を決めます。
- learning.reason: 09:00のスナップショットから復元すると、09:00より後に元のデータベースへ書き込んだ注文は含まれません。
- judgment: PASS: prompt fixes a 09:00 snapshot, post-09:00 writes on original DB, and not-yet-switched restore target; B is the explicit false assumption that later orders are in the snapshot, while A/C describe identifying and reconciling the delta. Learning states post-snapshot changes are absent.
## fund-release-012
- revision: 2
- correct: B, E
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 5
- source: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- learning.concept: 先に追加・移行し、以前の版が不要になってから古い構造を取り除きます。
- learning.reason: アプリケーションのデプロイではデータベースの構造は戻りません。 バックアップの存在だけでは、復元手順と所要時間を確認できません。
- judgment: PASS: prompt names application plus data-structure change and asks two false recovery assumptions; B (schema auto-reverts) and E (backup means restore need not be tested) are explicit errors, while A/C/D cover compatibility, restore validation, and post-backup data. Learning separates app rollback from data/schema recovery.

結論: 12/12 PASS。現行日本語正本の全問で対象・前提・問の極性/選択数がpromptにあり、全選択肢の説明と対応learningが判断境界を補足していた。修正が必要なIDはない。これは日本語正本の自己完結性監査であり、翻訳意味監査・AWS一次資料の別判定・Issue全体の完了判定を代替しない。
