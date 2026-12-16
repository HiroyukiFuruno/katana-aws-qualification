# DVA-C02 mock-2026-11 先頭10問 self audit

- reviewer: `/root/content_audit`（self audit。独立レビュー済みとは扱わない）
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/scs-independent-evidence-20261216`
- HEAD: `1cad838388ea449ec4529eb3222ebb93ce42ca12`
- 対象: `public/courses/dva-c02/mock-2026-11.json` の `dva-c02-practice-01`〜`10` と9翻訳。既存DVA正式台帳・候補との重複は確認できなかった。
- asset SHA: ja `bfcb327ea915e77e304fa3b771ff5bad5e4734709f4e2c45b18a745c5c716f90`; en `4f4f24ee70ff5b7182809492178b63645bbcaf0ca4ba57c7e86d4a03684706d6`; de `fa3997477c6a8c151425336f2469c89e6cd72f89bbc27bd2d4b500598036ab17`; es `068d4252244329963ee656d0ab21673f72f3bcdc39363afa176018ef54f7c39c`; fr `9f93f445ef79eac6998514e0bfeb2f5db631229a3f5b3b73b8eb6c7d713fb63f`; it `992f5d995821c267496ac75ebba3e850ff41bbe0a338007b35f85513b424c21f`; ko `70a3213b6fd33eff41a8fcb43cc8de5e692e9cf385135edf42f6551d257612824`; pt `2d8eac35adddcc4c736e15e26dd01aa63d3f9bac2601ef026a8c3e507404310b`; zh-CN `5e4b11e27306dc0f1c07067ea93765413a60b2788c7d9927a7bed878665da25f`; zh-TW `f6e151cd3dee00fa9bb8cb233e4e371a74c4f3a8cbe1890a9b8327243c91de75`。

## ID別照合

各問で正本・9翻訳の prompt、全 choices の text/explanation、correct、learning.reason/concept を個別に読み、正答条件と主要誤答の意味境界を比較した。全10 localeで正答と意味境界は一致した。

|ID|正答|直接根拠として確認したAWS資料|条件変更/判定|
|---|---|---|---|
|practice-01|A|https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html|SQS partial batch responseで失敗IDだけ再試行。全体例外、batch縮小、visibility短縮では個別成功を表せない。PASS候補|
|practice-02|D|https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html|発行済み2 versionのweighted alias、追加router不要。$LATEST・予約同時実行数では代替不可。PASS候補|
|practice-03|A|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html|PutItem + `attribute_not_exists` が同一書込みで既存項目を拒否。先読みScan/GetItemは競合窓が残る。PASS候補|
|practice-04|C|https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html|キー・HTTP method・期限を固定したpresigned PUT。CORSは認可でなく公開Putは過剰。10分という条件は発行側のexpiration適用。PASS候補|
|practice-05|A|https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html|アプリのDynamoDB権限はtask role、ECR取得等のexecution roleと分離。静的キー・ECR policyは不適切。PASS候補|
|practice-06|C|AWS公式の一般的な外部冪等契約資料が現行sourceに不足|同一注文の再試行に同じ冪等キーを使う、という設問推論は妥当。ただし提示sourceはAWS試験ガイドのみで決済APIの冪等契約を直接支持しない。PARTIAL（補助一次資料要）|
|practice-07|B|https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html|Kinesisは最小失敗sequence numberから再試行。SQS message ID/全batch失敗/成功返却では条件を満たさない。PASS候補|
|practice-08|B|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html|DynamoDB Streamsで確定変更をイベント源化し、受信側冪等性で二重処理を抑制。二重書き・Scan再送ではない。PASS候補|
|practice-09|A|https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html|トレースコンテキスト伝播で同一要求のサービス区間を追跡。CloudTrail/平均Duration/時刻比較ではp99経路を特定できない。PASS候補|
|practice-10|A|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html|読み込んだversion一致を条件に更新しversionを進める optimistic locking。無条件更新・TTLでは競合を防げない。PASS候補|

## 翻訳境界

en/de/es/fr/it/ko/pt/zh-CN/zh-TWについて、partial batch、weighted alias、conditional write、presigned PUT、task role、idempotency key、Kinesis sequence、DynamoDB Streams、distributed trace、optimistic lockingの各概念語が正答・誤答・learningで保持されていることを確認した。特に practice-01/07 のSQS message IDとKinesis sequence numberの区別、practice-05のtask roleとexecution roleの区別、practice-10の条件付き更新と強整合読み取りの区別に逆転はない。

## 残課題

`practice-06` のみ、外部決済サービスの同一冪等キー再利用をAWS公式一次資料が直接支持していない。問題・翻訳の修正は不要だが、採用するなら外部APIの公式冪等契約、またはAWSが提供する冪等性設計資料を補助出典として追加し、表示経路とURL gateを再確認する。正式ledger・教材・tracked fileは変更していない。
