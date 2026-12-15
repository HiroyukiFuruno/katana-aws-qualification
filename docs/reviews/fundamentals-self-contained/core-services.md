# core-services final12 self-contained Japanese review (2026-12-16)

clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
asset: public/fundamentals/delivery/core-services.json
asset SHA-256: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
unit: fundamentals.core-services
contentVersion: 8f8712d54065452cbb5fabc5579bbe4ebfc71203739a474b9a139d8c6befedfe

対象は現行日本語 delivery の finalQuestions 12件。各IDについて prompt、全choice text、全choice explanation、correct を直接実読し、対象/前提の自己完結性を判定した。

## fund-services-001
- revision: 3
- correct: A
- choices: 3
- source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html
- judgment: PASS: prompt states OS/app-managed virtual server; A directly answers and B/C identify Lambda/EBS contrasts.
## fund-services-002
- revision: 3
- correct: B
- choices: 3
- source: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- judgment: PASS: prompt specifies S3 upload and short resize; B matches event-triggered Lambda, A/C are explicit alternatives.
## fund-services-101
- revision: 4
- correct: A
- choices: 3
- source: https://docs.aws.amazon.com/lambda/latest/dg/welcome.html
- judgment: PASS: prompt names guest-agent and patch-date requirements; A satisfies both and C explains Lambda OS ownership.
## fund-services-102
- revision: 3
- correct: B
- choices: 3
- source: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- judgment: PASS: prompt asks the incorrect S3 storage statement; B is self-contained as EBS/block-device confusion.
## fund-services-103
- revision: 3
- correct: A
- choices: 3
- source: https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html
- judgment: PASS: prompt names EC2 OS filesystem and uploaded PDF; A is the incorrect S3-only disk choice, with B/C contrasts.
## fund-services-104
- revision: 3
- correct: C
- choices: 3
- source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- judgment: PASS: prompt names photo body and EC2 OS separation; C is an explicit IAM-as-storage error, A/B are concrete storage roles.
## fund-services-105
- revision: 3
- correct: A,D
- choices: 4
- source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- judgment: PASS: prompt asks two RDS/DynamoDB comparison statements; A/D state relational/SQL and key-access criteria, B/C are explicit false claims.
## fund-services-106
- revision: 3
- correct: B,E
- choices: 5
- source: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html
- judgment: PASS: prompt names customer/order/order-line monthly aggregation; B/E state join/aggregation and requirement-first selection.
## fund-services-107
- revision: 3
- correct: A,C
- choices: 4
- source: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- judgment: PASS: prompt asks two pre-DynamoDB design actions; A/C state key access patterns and query fit, B/D are explicit false actions.
## fund-services-108
- revision: 3
- correct: B,D
- choices: 4
- source: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- judgment: PASS: prompt names CSV inspection, database registration, and original retention; B/D are self-contained role/requirement errors.
## fund-services-109
- revision: 3
- correct: A,E
- choices: 5
- source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- judgment: PASS: prompt names photo retention, thumbnail-on-arrival, and search; A/E are explicit IAM/storage and compute errors.
## fund-services-110
- revision: 3
- correct: C,D
- choices: 4
- source: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- judgment: PASS: prompt names image retention and tracking-number history search; C/D explicitly violate requirements-first and responsibility separation.

結論: 12/12 PASS。対象、前提、問の肯定/否定、必要選択数がprompt内にあり、誤答の理由もchoice explanation単独で追える。修正が必要なIDはなかった。これは日本語正本の自己完結性監査であり、翻訳意味監査やAWS一次資料の別判定を代替しない。
