# SCS-C03 d6-022・023・025〜027・d1-029〜032 独立監査証跡

- reviewer: `/root/plans_audit` (会話で担当分離を確認済み)
- candidate evidence作成担当: 不明（候補scratchに作成者識別情報なし）
- 担当分離: 候補作成担当と独立review担当が同一でないことを会話上の担当割当で確認。候補作成者の氏名/agent ID自体は記録されていないため、不明として扱う。
- independent review was performed against current 10 locale assets; this report preserves the direct-fact versus scenario-inference distinction from the independent review.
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

## scs-c03-d6-022
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/waf/latest/developerguide/security-group-content-audit-policy-findings.html — security-group content auditのpolicy比較とfindings。非破壊条件は設問推論。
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

## scs-c03-d6-023
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/artifact/latest/ug/accept-org-agreement.html — organization agreement acceptance。設問の委任条件は推論。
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

## scs-c03-d6-025
- revision: 1 / 正答: C,D
- AWS根拠: https://docs.aws.amazon.com/lake-formation/latest/dg/resource-links-about.html — resource linkと共有Catalog object。権限分離は設問適用。
|ja|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C,D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C,D|確認済み|PASS|

## scs-c03-d6-026
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/servicecatalog/latest/adminguide/managing-versions.html — product version lifecycle。既存provisioned productへの適用は推論。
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

## scs-c03-d6-027
- revision: 1 / 正答: A,E
- AWS根拠: https://docs.aws.amazon.com/ram/latest/userguide/getting-started-sharing.html — RAM resource sharing。organization条件は設問適用。
|ja|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A,E|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A,E|確認済み|PASS|

## scs-c03-d1-029
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-custom-insights.html — custom insightsとfilter。条件適用は推論。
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

## scs-c03-d1-030
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/runtime-monitoring-after-configuration.html — Runtime Monitoring後のfinding。運用条件は推論。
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

## scs-c03-d1-031
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/inspector/latest/user/scanning_resources_lambda_code.html — Lambda code scanning。条件適用は推論。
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

## scs-c03-d1-032
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CWL_QuerySyntax-FilterIndex.html — Logs Insights filterIndex。query条件への適用は推論。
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d6-025、scs-c03-d6-027。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
