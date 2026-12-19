# SCS-C03 d1-009〜018 独立監査証跡

- reviewer: `/root/recovery_audit`
- candidate evidence作成担当: 不明（候補ファイルに作成者識別情報なし）
- 担当分離: 候補作成担当と独立review担当が同一でないことを会話上の担当割当で確認。候補作成者の氏名/agent ID自体は記録されていないため、不明として扱う。
- HEAD: `754903046dbe9afc69b7e44a081c448b34b1ef45`
- 対象の正本・9翻訳を全文再読し、候補 evidence と突合した。AWS本文の直接事実と設問条件への適用推論を分離した。実環境操作は未実施。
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

## scs-c03-d1-009
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_findings_eventbridge.html — 同一findingの後続通知頻度。初回通知との区別は設問条件からの適用推論。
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

## scs-c03-d1-010
- revision: 1 / 正答: B,D
- AWS根拠: https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning-enhanced.html — Inspector連携、OS/言語package、continuous filterと再評価。digest不変の適用は設問条件。
|ja|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B,D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B,D|確認済み|PASS|

## scs-c03-d1-011
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-create-unused.html — 組織対象unused analyzerと評価期間。90日と削除を人に委ねる部分は設問条件。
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

## scs-c03-d1-012
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html — authenticator logとIAM/RBAC認証。診断順序はシナリオ適用。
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

## scs-c03-d1-013
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/cloudwatch-controls.html — root user usageにlog metric filterとalarm。CloudTrail由来の適用は設問条件。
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

## scs-c03-d1-014
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html — Resolver cache応答はquery logの重複記録にならない。全呼出し数への適用は推論。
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

## scs-c03-d1-015
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/config/latest/developerguide/oversized-notification-example.html — oversized summary、resource/time、完全CIのS3保存。履歴時点の選択は推論。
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

## scs-c03-d1-016
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html — cross-account log sharingと宛先側認可。組織限定は設問適用。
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

## scs-c03-d1-017
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/monitor-with-eventbridge-s3-malware-protection.html — S3 object scan result eventをEventBridgeへ発行。tag failureは別イベント。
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

## scs-c03-d1-018
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/findings-workflow-status.html — NOTIFIEDはworkflow statusでCompliance.Statusとは別。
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d1-010、scs-c03-d1-013。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
