# cidr-subnets final12 Japanese self-contained review (2026-12-16)

clone: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
asset: public/fundamentals/delivery/cidr-subnets.json
asset SHA-256: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
unit: fundamentals.cidr-subnets
contentVersion: 7e4eabc3caf5bda0aa9fa2744957e8d4100702e0da95a5b36ae86dfeba777ffd

対象は現行日本語 delivery の finalQuestions 12件。各IDについて prompt、全choices[].text、全choices[].explanation、correct、requiredChoices、selectionPolarity、および public/fundamentals/content.json の同一IDにある learning.concept/reason を直接実読し、対象・前提・要求が単独で分かるか判定した。

## fund-cidr-001
- revision: 3
- correct: A
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: プレフィックスの長さと範囲
- learning.reason: /26は/24よりネットワーク部が2ビット長いため、同じ開始アドレスなら範囲は4分の1です。
- judgment: PASS: prompt names same-start 10.0.0.0/24 and /26 comparison; A states narrower range, B/C are explicit prefix/range errors. Learning explains the 2-bit extension and quarter range.
## fund-cidr-002
- revision: 3
- correct: B
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: 等しいサイズへの分割
- learning.reason: /24のアドレス範囲を4分割するには、プレフィックスを2ビット伸ばして /26 にします。
- judgment: PASS: prompt specifies splitting 10.0.0.0/24 into four non-overlapping equal subnets; B /26 is directly determined, A/C are explicit alternatives. Learning states two extra prefix bits.
## fund-cidr-101
- revision: 3
- correct: C
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: 分割したアドレス範囲の比較
- learning.reason: 隣接する2つの /26 を合わせると128アドレスで、/24全体の256アドレスには達しません。
- judgment: PASS: prompt gives two concrete /26 allocations inside /24 and asks the incorrect statement; C falsely equates two /26 with full /24, while A/B provide exact counts. Learning repeats 128 vs 256.
## fund-cidr-102
- revision: 2
- correct: B
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- learning.concept: アベイラビリティーゾーンとアドレスの重複
- learning.reason: 異なるアベイラビリティーゾーンでも、同一VPC内のサブネット同士のCIDRは重ねられません。
- judgment: PASS: prompt specifies same VPC across two AZs and asks the incorrect CIDR rule; B is explicit cross-AZ overlap error, A/C state containment/range checks. Learning states same-VPC overlap is prohibited.
## fund-cidr-103
- revision: 3
- correct: A, D
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- learning.concept: 既存サブネットとの重複とVPC範囲
- learning.reason: 10.0.0.64/26は既存範囲と重なります。10.0.1.0/26はVPCに割り当てた範囲の外です。
- judgment: PASS: prompt gives VPC /24 and existing /25 plus four candidate /26s; A overlaps and D is outside, while B/C fit. Learning explains both failure boundaries.
## fund-cidr-104
- revision: 3
- correct: A, B
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- learning.concept: サブネットに割り当てられるCIDR
- learning.reason: 候補がVPCのCIDRの中に完全に収まり、同じVPCの既存サブネットと重ならないことを確認します。
- judgment: PASS: prompt asks two conditions for retaining existing subnets; A containment and B non-overlap are direct, C/D are unrelated metadata/route distractors. Learning states both conditions.
## fund-cidr-105
- revision: 2
- correct: B
- requiredChoices: 1
- selectionPolarity: correct
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: AWSが予約するアドレス
- learning.reason: /26の64個からAWSが予約する先頭の4個と末尾の1個を引いた59個を割り当てられます。
- judgment: PASS: prompt specifies ordinary AWS IPv4 /26 and asks assignable count; B=59 follows 64 minus five reserved, A/C are explicit arithmetic alternatives. Learning states the reserved-address rule.
## fund-cidr-106
- revision: 2
- correct: A, C
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: アドレスの需要と余裕
- learning.reason: AWSの予約分を含めて必要な範囲を見積もり、/26の割り当て可能数59個に対して余裕が足りるかを確認します。
- judgment: PASS: prompt gives max 50 IPv4 addresses with uncertain growth; A includes reserved capacity and C checks /26 headroom, B/D are explicit planning errors. Learning binds demand, reservations, and margin.
## fund-cidr-107
- revision: 2
- correct: A
- requiredChoices: 1
- selectionPolarity: incorrect
- choiceCount: 3
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- learning.concept: アドレスが足りないときの計画
- learning.reason: AWSが予約するアドレスは、通常のEC2に割り当てられません。必要数に合う別のサブネットや配置を検討します。
- judgment: PASS: prompt asks incorrect handling of AWS-reserved addresses in a live VPC; A proposes assigning reserved IPs, B/C correctly describe planning effects. Learning states reserved IPs cannot be assigned to ordinary EC2.
## fund-cidr-108
- revision: 2
- correct: A, B
- requiredChoices: 2
- selectionPolarity: correct
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- learning.concept: 直接接続に必要なアドレスと経路
- learning.reason: EC2側のパブリックIPv4またはElastic IPと、インターネットゲートウェイへの外部向け経路を確認します。
- judgment: PASS: prompt specifies direct IPv4 HTTPS to EC2 and says listener/communication permission are already set; A IGW route and B public IPv4/EIP are the two remaining address/path conditions, C/D are naming/CIDR errors. Learning matches.
## fund-cidr-109
- revision: 2
- correct: B, D
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- learning.concept: 公開IPv4だけでは接続できない理由
- learning.reason: サブネット名だけでは経路を判断できません。経路、通信許可、接続先の待ち受けを確認します。
- judgment: PASS: prompt specifies public IPv4 EC2 HTTPS failure investigation; B ignores route by name and D ignores port/listener by CIDR, while A/C are valid checks. Learning explicitly separates route, permission, and listener.
## fund-cidr-110
- revision: 2
- correct: B, C
- requiredChoices: 2
- selectionPolarity: incorrect
- choiceCount: 4
- source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- learning.concept: 公開範囲を必要な入口に限定する
- learning.reason: インターネットから到達させるのはWeb層に限定し、内部層の外向き通信と各層の通信許可は別に設計します。
- judgment: PASS: prompt names three VPC tiers and direct internet only to Web; B/C incorrectly treat route/SG or names as sufficient isolation, while A/D express scoped exposure. Learning states Web-only exposure and separate internal controls.

結論: 12/12 PASS。現行日本語正本の全問で対象・前提・問の極性/選択数がpromptにあり、全選択肢の説明と対応learningが判断境界を補足していた。修正が必要なIDはない。これは日本語正本の自己完結性監査であり、翻訳意味監査・AWS一次資料の別判定・Issue全体の完了判定を代替しない。
