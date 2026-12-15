# SCS-C03 d6-022・023・025〜027・d1-029〜032 独立監査証跡

- reviewer: `/root/plans_audit` (会話で担当分離を確認済み)
- candidate evidence作成担当: 不明（候補scratchに作成者識別情報なし）
- 担当分離: 候補作成担当と独立review担当が同一でないことを会話上の担当割当で確認。候補作成者の氏名/agent ID自体は記録されていないため、不明として扱う。
- independent review was performed against current 10 locale assets; this report preserves the direct-fact versus scenario-inference distinction from the independent review.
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
