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

- ja SHA-256: ca7fb7453eb3a79a42788690adfdfc0bf020791c22c783cdb533e2dc5d6ec6f8
- en SHA-256: 9148f831b5106c15d3efa04f1bc3b89e231e2b4bfe9bae4d19e5a66184512e1e
- de SHA-256: 4af5ecd193f67ae851cfcfcded11c9d024f3417f15997538c73bdddb24b237bb
- es SHA-256: ac216aa3095a8e125bfe405b16d78beff96aedbb7d6c7fbf6c75f87fdf008ce1
- fr SHA-256: bf97204b98d11cf33a847030133e900e0bdcf9ea86ba43cc914c37a07400a07d
- it SHA-256: c2f928d86d176254e0b0ee090e38afc539279cc0308db6b1fdbe69e529c6aa03
- ko SHA-256: a534f12462fc533bf5211860530be316b5acc2ef60b9cb3bd266177dfe8f3d85
- pt SHA-256: 9f850b5cd2d337ca3b8da7fd6224761a236fa6540e31135a273b0de4dfb61b3c
- zh-CN SHA-256: 3759eeb0660b88258421edb8fb1a0e21e832794af8c7d0a12999cc8c83ab71f1
- zh-TW SHA-256: 16b629f0ae8637ad4790b8e7603432513960ac65a43b7f7955fb51e0ac46c3d9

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
