# SCS candidate9 isolated evidence (2026-12-16)

- reviewer: `/root/content_audit` (initial) and `/root/plans_audit` (independent)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch/HEAD: `release/scs-saa-aif-audit-20261216` / `fde385659b39259dc7e4aaf9cf18a2e88c96d5c6` (asset SHAは独立再読と一致)
- 9 questions x 10 locales were individually read. Direct AWS facts and scenario application are separated below.
- Independent re-review confirmed d1-026, d2-019, d2-020, and d2-023 as PASS: direct AWS facts and scenario application are separated; scenario inference alone is not treated as partial.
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

## scs-c03-d1-025
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html — `srcaddr` と `pkt-srcaddr` の区別。
- 直接事実と推論: Flow Logsのアドレス項目は直接事実。NAT越しの複数subnet分類への適用は推論。
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d1-026
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-access-logs.html — NLB TLS access log; https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-listeners.html — TCP passthrough and TLS termination.
- 直接事実と推論: AWS docsはTLS listenerのログ項目とTCP listenerのtarget passthroughを直接支持する。backendで実TLS versionを記録するDは設問条件への適用推論。補助出典を追加してPASSとした。
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d1-027
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html — initial destination requirements.
- 直接事実と推論: same-account/Region delivery requirement is direct; later central aggregation is scenario application.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d1-028
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/automation-rules.html — Automation rule criteria/actions.
- 直接事実と推論: finding criteria/actions are direct; critical-asset selection is application inference.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d2-018
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html — standby and desired-capacity behavior.
- 直接事実と推論: standby removes the instance from load balancing and desired-capacity handling is direct; the stated capacity-limit scenario is application.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d2-019
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html — SCP guardrail, no permission grant, member-account scope.
- 直接事実と推論: SCP facts are direct. The investigation role must have separate IAM read/evidence permissions; constraining change actions while preserving that path is scenario application, not SCP bypass.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d2-020
- revision: 1 / 正答: C
- AWS根拠: https://aws.amazon.com/security/vulnerability-reporting/ — AWS abuse form/Trust & Safety is distinguished from vulnerability reporting.
- 直接事実と推論: abuse-vs-vulnerability channels are direct on the AWS page; applying the condition “third-party AWS resource impersonation, no intrusion” to abuse reporting is scenario inference. Re:Post supplemental URLs are not used because the source policy permits docs.aws.amazon.com/aws.amazon.com and the AWS page itself is sufficient.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d2-021
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/api/API_UpdateEventSourceMapping.html — disable one event-source mapping.
- 直接事実と推論: mapping-level disable is direct; retaining other invocation paths follows the stated scenario.
|locale|prompt|choices|explanation|answer|learning|判定|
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

## scs-c03-d2-023
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/config/latest/APIReference/API_PutRemediationConfigurations.html — stale periodic compliance snapshot; https://docs.aws.amazon.com/config/latest/developerguide/setup-autoremediation.html — remediation may act on stale evaluation.
- 直接事実と推論: stale snapshot is direct. Re-reading the current resource and changing only while still noncompliant is the explicit scenario requirement applied to that fact, not an API guarantee.
|locale|prompt|choices|explanation|answer|learning|判定|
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d2-019。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
