# SCS-C03 next10d evidence

- Source scratch: `/private/tmp/kaq-scs-c03-next10d-corrected-20261216/output/scs-c03-next10d-corrected-20261216/evidence.md`
- Scope: current `full-mock-2026-11`, revision 1, ten locales (`ja`, `en`, `de`, `es`, `fr`, `it`, `ko`, `pt`, `zh-CN`, `zh-TW`).
- All ten asset SHA-256 values are fixed in the formal ledger. The current values are verified against the source scratch and the current clone before integration.
- ja SHA-256: 14b5f8b3beb8939aff5f79febeb4026b0b5d2bee71fee97446d45390ea995617
- en SHA-256: a7efe376793d8b8c70fd9025fb6b1a93005664bfb846015257470a3a21067bbb
- de SHA-256: 53deca78509c8e40444eb5da93ddee1737bf1c9313e66afe74b22815ee22b975
- es SHA-256: 89cf3371a8c5761b17ae84d7c5ae84874adabb05721d9714d2ad984f3cbb377a
- fr SHA-256: 017b045ae1e18fdc78da9f5cd300d772aa3e67fc6061fa8c9a89f26b7770ce19
- it SHA-256: 59907a273b3a349d821e4198533ec0242da6521c6d837e1e0fd1cb48fd1638a7
- ko SHA-256: 25db437066fb5c7778e39902014d625dbf14b50697ba9abec9621938e0fb5b67
- pt SHA-256: c9396a574d7b3fb2e6d126797b3d9640307e73c8aad93b4056812e23f0005416
- zh-CN SHA-256: babcada8a0cf617aa2602f09d5d16eba925cd3a62915585dce226a1858685eb8
- zh-TW SHA-256: c0b5c2be9c1ad33955e81a7535159dc3b64cc0e3a092e9010ca6b4d5ac8f5cd5

| ID | Correct | AWS primary source | Evidence boundary |
|---|---|---|---|
| scs-c03-d1-047 | A | https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html | GuardDuty threat entity domain list is direct; trusted-list/IP behavior is applied to the scenario. |
| scs-c03-d1-048 | D | https://docs.aws.amazon.com/sns/latest/dg/sns-key-management.html | SNS encrypted-topic KMS permissions are direct; publisher-side denial versus subscriber permissions is applied to the scenario. |
| scs-c03-d2-036 | A | https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html | CloudWatch alarm stop condition is direct; the staging exercise boundary is scenario application. |
| scs-c03-d2-037 | D | https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.safety-rules.html | ARC assertion rule keeping at least one control On is direct; the failover operation is scenario application. |
| scs-c03-d2-038 | B | https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html | Recycle Bin retention and restore before expiry are direct; same-Region/tag conditions are applied to the scenario. |
| scs-c03-d2-039 | A | https://docs.aws.amazon.com/health/latest/ug/view-organizational-view-events.html | AWS Health organizational view and affected account/resource details are direct. |
| scs-c03-d2-040 | A,D | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html | Retry/Catch behavior is direct; bounded transient retry and incident handoff are scenario application. |
| scs-c03-d2-041 | D | https://docs.aws.amazon.com/solutions/automated-forensics-orchestrator-for-amazon-ec2/ | Step Functions triage separately determines isolation from Security Hub action and acquisition from tags; approval policy and collection-only choice are scenario premises/application. |
| scs-c03-d2-042 | D | https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-efs.html | EFS restore recovery-directory behavior is direct; preserving original paths is scenario application. |
| scs-c03-d2-043 | C,E | https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_incident_response_pre_provision_access.html | Pre-provisioned temporary/break-glass access is direct; the exercise and approval sequence is scenario application. |

## scs-c03-d1-047
- revision: 1 / correct: A
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_upload-lists.html — GuardDuty threat entity domain list supports detection.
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

## scs-c03-d1-048
- revision: 1 / correct: D
- AWS根拠: https://docs.aws.amazon.com/sns/latest/dg/sns-key-management.html — Encrypted SNS topics require KMS permissions for the publisher.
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

## scs-c03-d2-036
- revision: 1 / correct: A
- AWS根拠: https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html — A CloudWatch alarm stop condition stops the FIS experiment.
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

## scs-c03-d2-037
- revision: 1 / correct: D
- AWS根拠: https://docs.aws.amazon.com/r53recovery/latest/dg/routing-control.safety-rules.html — An assertion rule can keep at least one routing control On.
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

## scs-c03-d2-038
- revision: 1 / correct: B
- AWS根拠: https://docs.aws.amazon.com/ebs/latest/userguide/recycle-bin.html — A retained EBS snapshot can be restored before expiry.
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

## scs-c03-d2-039
- revision: 1 / correct: A
- AWS根拠: https://docs.aws.amazon.com/health/latest/ug/view-organizational-view-events.html — Organizational view exposes affected accounts and resources.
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

## scs-c03-d2-040
- revision: 1 / correct: A,D
- AWS根拠: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html — Step Functions supports bounded Retry and Catch error handling.
|ja|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A,D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A,D|確認済み|PASS|

## scs-c03-d2-041
- revision: 1 / correct: D
- AWS根拠: https://docs.aws.amazon.com/solutions/automated-forensics-orchestrator-for-amazon-ec2/ — Step Functions triages isolation from Security Hub action and acquisition from tags.
- Direct fact: Step Functions triages the request, uses Security Hub action for isolation need and tags for acquisition need, then starts the selected flow.
- Inference: “approved conditions” are organizational scenario premises; D applies the AWS triage separation and is not presented as an AWS-defined approval policy.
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

## scs-c03-d2-042
- revision: 1 / correct: D
- AWS根拠: https://docs.aws.amazon.com/aws-backup/latest/devguide/restoring-efs.html — AWS Backup restores EFS items into a recovery directory.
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

## scs-c03-d2-043
- revision: 1 / correct: C,E
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_incident_response_pre_provision_access.html — Pre-provisioned access reduces incident response time.
|ja|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C,E|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C,E|確認済み|PASS|

The source scratch contains the Japanese prompt, every choice and explanation, learning fields, and the ten-locale reading table for each ID. This document records the direct-fact versus scenario-inference boundary without changing the question assets.
