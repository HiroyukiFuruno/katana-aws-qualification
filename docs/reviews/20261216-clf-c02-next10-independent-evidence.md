# CLF-C02 next 10 independent audit evidence

- reviewer: `/root/content_audit` (independent review; initial review `/root/plans_audit`)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/clf-dva-audit-20261216`
- HEAD: `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/clf-c02/mock-2026-11.json` and the nine current locale assets
- initial review report: `docs/reviews/20261216-clf-c02-next10-independent-audit.md`
- independent semantic review: this evidence, reviewer `/root/content_audit`
- AWS URL reachability: not verified in this scratch gate; URLs are recorded as the sources from the independent semantic review.

## Asset SHA-256

- ja SHA-256: 8b5501c0045f9e60625bc099cc293fa35c1e11e6d0f95f59d4a41da3f45cd4e2
- en SHA-256: 56c854688624d7c3370fe6e67420d08491a5bb10562204d6e34232f69e4d8cc2
- de SHA-256: 606023cfbe574c5f0cf3bcee1a70f8d5b4cd2ef124ee1545dfefdf05559d6925
- es SHA-256: aa5af4ba221b641dac669dcd7e149919eca3c852783cedcd4b9e7f7c010d0c78
- fr SHA-256: b33905e5f39b48bda7f23f6692e3d54121407464517925e594c3abeeb7a063cb
- it SHA-256: 789cc7220e70a7792cb3e07fef8594d8ac49bda879ea61821f732fdbcf514e2d
- ko SHA-256: a22ad393c37696ff65bb6b50977058ace23a249548da200d4317e5d7383f1d6a
- pt SHA-256: 069bb4dcc1eb64939c8b9300f31c87eddc924edfb9b214ad1fe1f469f2e74936
- zh-CN SHA-256: 8e0aa5122eb8e138200aa578194642c52ceeb29d7b39e83a211a7a7ac5400769
- zh-TW SHA-256: 2065cb151c24128f697e5a0ca18ae3696a0c0a70c58f91399634ea8966693570

|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|

## clf-c02-concept01-007
- revision: 1 / 正答: C,E
- AWS根拠: https://docs.aws.amazon.com/whitepapers/latest/establishing-your-cloud-foundation-on-aws/get-started-cloud-services.html — Region選択で利用可能サービスとデータレジデンシー要件を直接確認。IAM制限やCloudFront近接性との区別は設問条件への適用。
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

## clf-c02-concept01-008
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html — RPOとRTOを別の復旧目標として定義。15分と2時間の対応付けは設問条件への適用。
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

## clf-c02-concept01-009
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sus_sus_data_a6.html — 不要な重複データの削減とライフサイクル削除を直接支持。必須記録と一時ファイルの区別は設問条件への適用。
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

## clf-c02-concept01-010
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html — 定期的な復旧テストで利用可能なデータとRTO/RPOを検証する事実を直接支持。隔離復元と測定の選択は設問適用。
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

## clf-c02-concept01-011
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html — 供給開始を短縮してagilityを高める事実を直接支持。需要に応じた容量変更との区別は設問適用。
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

## clf-c02-concept01-012
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html — CAFの4段階とLaunchのproduction pilotを直接支持。Scaleへの適用は設問条件。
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

## clf-c02-concept01-agent-001
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html — Operational Excellenceの準備・運用・進化・継続的改善を直接支持。小さく可逆な変更と自動化の分類は設問適用。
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

## clf-c02-concept01-agent-002
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/people-perspective.html — People perspectiveの組織・役割・技能・訓練を直接支持。Platformとの区別は設問適用。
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

## clf-c02-concept01-agent-003
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html — 需要集約による単位コスト低下を直接支持。固定費やvertical scalingとの選択肢比較は設問適用。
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

## clf-c02-sec01-001
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html — KMSが暗号化キーとkey policyを管理する事実を直接支持。Secrets Manager、ACM、Artifactとの責務区別は設問適用。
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

許容できるデータ損失は最大15分、復旧時間は2時間。問うのは前者のRPOで、正答Cを維持した。 対象は clf-c02-concept01-008。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
