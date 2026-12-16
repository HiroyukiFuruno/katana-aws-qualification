# DVA-C02 first10 gate evidence (formal review candidate)

初回監査担当: `/root/content_audit`。独立再監査担当: `/root/plans_audit`。現行10 assetを再計算し、10問×10 localeを再読した。本監査では教材・既存正式ledgerを変更していない。以下はこの候補文書と同ディレクトリの監査報告に固定した記録である。

- ja SHA-256: bfcb327ea915e77e304fa3b771ff5bad5e4734709f4e2c45b18a745c5c716f90
- en SHA-256: 4f4f24ee70ff5b7182809492178b63645bbcaf0ca4ba57c7e86d4a03684706d6
- de SHA-256: fa3997477c6a8c151425336f2469c89e6cd72f89bbc27bd2d4b500598036ab17
- es SHA-256: 068d4252244329963ee656d0ab21673f72f3bcdc39363afa176018ef54f7c39c
- fr SHA-256: 9f93f445ef79eac6998514e0bfeb2f5db631229a3f5b3b73b8eb6c7d713fb63f
- it SHA-256: 992f5d995821c267496ac75ebba3e850ff41bbe0a338007b35f85513b424c21f
- ko SHA-256: 70a3213b6fd33eff1a8fcb43cc8de5e692e9cf385135edf42f6551d257612824
- pt SHA-256: 2d8eac35adddcc4c736e15e26dd01aa63d3f9bac2601ef026a8c3e507404310b
- zh-CN SHA-256: 5e4b11e27306dc0f1c07067ea93765413a60b2788c7d9927a7bed878665da25f
- zh-TW SHA-256: f6e151cd3dee00fa9bb8cb233e4e371a74c4f3a8cbe1890a9b8327243c91de75

## dva-c02-practice-01
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html — ReportBatchItemFailures makes only failed SQS messages visible again; successful records are not needlessly retried.
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## dva-c02-practice-02
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html — weighted aliases split traffic between two published versions and allow rollback.
|ja|確認済み|確認済み|確認済み|D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|D|確認済み|PASS|

## dva-c02-practice-03
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html — attribute_not_exists on PutItem rejects an existing key and prevents overwrite.
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## dva-c02-practice-04
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html — a presigned URL binds bucket/key/method/expiry and permits upload without AWS credentials.
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## dva-c02-practice-05
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-iam-roles.html — task roles provide application permissions; execution roles are for ECS/Fargate agent operations.
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## dva-c02-practice-06
- revision: 2
- AWS根拠: https://docs.aws.amazon.com/powertools/typescript/latest/features/idempotency/ — idempotent operations are safe to retry with the same input; the payment provider's same-key contract is an explicit question premise.
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## dva-c02-practice-07
- revision: 1
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/dg/services-kinesis-batchfailurereporting.html — Lambda retries Kinesis records from the lowest failed sequence number.
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## dva-c02-practice-08
- revision: 1
- AWS根拠: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.html — DynamoDB Streams captures committed item-level modifications for downstream processing.
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## dva-c02-practice-09
- revision: 1
- AWS根拠: https://docs.aws.amazon.com/xray/latest/devguide/xray-services-lambda.html — X-Ray links sampled request segments across Lambda and downstream calls.
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## dva-c02-practice-10
- revision: 1
- AWS根拠: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_OptimisticLocking.html — version-conditioned writes detect stale writers and return ConditionalCheckFailedException.
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|
