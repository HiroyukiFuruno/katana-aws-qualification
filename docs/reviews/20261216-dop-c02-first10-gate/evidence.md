# DOP-C02 first10 audit evidence

- reviewer: `/root/content_audit`; independent reread: `/root/plans_audit`
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/scs-saa-aif-audit-20261216` / `87b263118182679cad381ab614b7a884d1d4c1a1`
- scope: current `dop-c02-practice-01` through `dop-c02-practice-10`, revision/correct answer, all ten locale assets
- semantic result: all ten IDs PASS; AWS direct facts are separated from scenario application below
- ja SHA-256: 46e79bc8d2828763211399ede75ad930798686889534e9b14be9f1b4ca508795
- en SHA-256: 60317867106d1fe87ec7d1138db935a9640d4caa9ea57ce46158d2559ec3ef4e
- de SHA-256: 2a19b46d16a40ccd917064c379e7de3d0bf057dc103e10724d4f4949c87aa3a4
- es SHA-256: 8978c7f8f7fcab80f7a35da1e6a07ba8d035d32c0fa2bbcd143204cb26c3dd26
- fr SHA-256: 3bae0c6886a093d21a35f81078b2e9c1fea58fafa45fe882bbff60a0d8bce94e
- it SHA-256: 6b2304ad07c320ee30fce4fc062943dc8bcb814a8070638ffccd1f640224333c
- ko SHA-256: 186038e6ce354a528a99400c1aad9305169b359abbf34f56a00f5bb843ca32a3
- pt SHA-256: 63629f74dbd7bd616295c4c081b68dcd95e847aa9c91a100501ab85e08d228c0
- zh-CN SHA-256: 12fc0e2a6ec3ae475f6e90023c8842f0ef94c2ecd52022dc2707b2547f35df30
- zh-TW SHA-256: 1e4a90503dc8ba191ca1544e1fda87becd39b96d49f19432f82fa30ae9500b82

## dop-c02-practice-01

- revision: 2 / correct: D
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/dg/lambda-managed-instances-deployments.html — CodeDeploy canary traffic shifting, wait period, and alarm rollback are documented; the 10% rollout and alarm-gated promotion are the scenario application.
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

## dop-c02-practice-02

- revision: 2 / correct: D
- AWS根拠: https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-orgs-associate-stackset-with-org.html — service-managed StackSets use Organizations and target OUs; the Security OU rollout is scenario application.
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

## dop-c02-practice-03

- revision: 2 / correct: B
- AWS根拠: https://docs.aws.amazon.com/imagebuilder/latest/userguide/ — Image Builder documents build, test, and distribution stages; selecting the managed AMI pipeline is scenario application.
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

## dop-c02-practice-04

- revision: 2 / correct: B
- AWS根拠: https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html — Config can detect noncompliance and invoke SSM Automation remediation; periodic drift handling is scenario application.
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

## dop-c02-practice-05

- revision: 2 / correct: A
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html — composite alarms combine alarm states with Boolean logic; AND escalation is scenario application.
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

## dop-c02-practice-06

- revision: 2 / correct: D
- AWS根拠: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html — ECS circuit breaker detects deployment failure and can roll back to the last completed deployment; automatic recovery is scenario application.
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

## dop-c02-practice-07

- revision: 1 / correct: A
- AWS根拠: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html — ECS deployment controls use task-definition revisions; immutable image-digest promotion is scenario application.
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

## dop-c02-practice-08

- revision: 1 / correct: C
- AWS根拠: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html — AWS Backup restore testing validates recoverability through restore jobs; isolated DR runbook validation is scenario application.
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

## dop-c02-practice-09

- revision: 1 / correct: C
- AWS根拠: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html — approval actions pause a pipeline until approval; execution-ID and digest binding is scenario application.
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

## dop-c02-practice-10

- revision: 1 / correct: D
- AWS根拠: https://docs.aws.amazon.com/codepipeline/latest/userguide/detect-state-changes-cloudwatch-events.html — CodePipeline state changes, including failures, can be delivered through EventBridge; SNS notification routing is scenario application.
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
