# SCS-C03 d6-015〜d1-024 独立監査証跡（保留解消版）

- reviewer: `/root/plans_audit`（会話で担当分離を確認済み）
- d1-024はKinesis `DeliveryThrottling` と `WriteProvisionedThroughputExceeded` のAWS一次資料を追加確認し、直接事実と時間相関の運用推論を分離した。
- ja SHA-256: aca056dedc16c90cf0a2ebc3f17b3e0424b7229b5bffb6337fd1d243e7e8abd3
- en SHA-256: 9a042019f6afa14cdfca422c81bd0f4f1101c32755fa48a6077771e294abb7b5
- de SHA-256: 8b1f78df630ce420dc28c5c7a69afae0486a3b5b13596b7bd06f1a2adae56b36
- es SHA-256: 597a1505f1e1513f50a554ecd6eda605db77e1ef142687aeb771759bd8b7887d
- fr SHA-256: a8eb192961d0980c9c0afa8080c96be6c635add03c6694d2cfd1f7016270eebc
- it SHA-256: fae3fa3466f554ef6bdaa0d1674cff42f57eeb10a7591a2fff7cc03476a1fb30
- ko SHA-256: 34f110cb88b5e1b96db94db76c378bb55a0aab913642b3935e692bca06007c06
- pt SHA-256: e5953eae71f9d8ceac6a541778ff2d20e49f38c4f13701321192e7820ee93fc5
- zh-CN SHA-256: 3c7c89475cc8ab5c5d83e40f8998421f1ab1a6a25a13dd0b6d8ec87e1d7eca54
- zh-TW SHA-256: 2c9ef3f932f774c7a67a904679a4d5ec67a77489daf2db5e8975f4a792ae65ab

|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|

## scs-c03-d6-015
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-guard.html — CloudFormation GuardをCIでtemplateへ適用。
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

## scs-c03-d6-016
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html — VPC Block Public AccessのIngress-only blockとNAT egress維持。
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

## scs-c03-d6-017
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/controltower/latest/userguide/resolving-drift.html — drift解消後のLanding Zone reset。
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

## scs-c03-d6-018
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/central-configuration-intro.html — central configuration policyを子OUへassociate。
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

## scs-c03-d1-019
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-network-events-with-cloudtrail.html — network activity eventsでendpointと拒否errorを絞る。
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

## scs-c03-d1-020
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-insights-events-with-cloudtrail.html — API error rate anomaly検出。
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

## scs-c03-d1-021
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/inspector/latest/user/scanning-ec2.html — hybrid scanningでagentless/agent-basedを併用。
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

## scs-c03-d1-022
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/macie/latest/user/discovery-asdd-how-it-works.html — automated sensitive data discoveryの代表object分類。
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

## scs-c03-d1-023
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html — control-plane log有効化に必要なsubnet空きIP。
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

## scs-c03-d1-024
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatch-Logs-Monitoring-CloudWatch-Metrics.html — DeliveryThrottlingを直接定義。補助: https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html — WriteProvisionedThroughputExceededはPutRecord/PutRecordsのthrottled records。両metricの時間相関は設問適用推論。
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

### 2026-12-19 の再照合

対象設問の全言語の内容は前回と一致。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
