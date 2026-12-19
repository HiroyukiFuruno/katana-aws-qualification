# SCS-C03 next10d evidence

- Source scratch: `/private/tmp/kaq-scs-c03-next10d-corrected-20261216/output/scs-c03-next10d-corrected-20261216/evidence.md`
- Scope: current `full-mock-2026-11`, revision 1, ten locales (`ja`, `en`, `de`, `es`, `fr`, `it`, `ko`, `pt`, `zh-CN`, `zh-TW`).
- All ten asset SHA-256 values are fixed in the formal ledger. The current values are verified against the source scratch and the current clone before integration.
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d1-048、scs-c03-d2-040、scs-c03-d2-042、scs-c03-d2-043。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
