## fund-dns-002
- locale: zh-CN
- revision: 3
- correct: A,C
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 0ccc8950dd31b1146bb3683100e3294f4756694a4982785651f570fa4e2f56c7
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "使整个互联网都能够解析私有托管区域",
      "explanation": "私有托管区域用于在与其关联的 VPC 内进行名称解析。"
    },
    {
      "id": "B",
      "text": "确认查询来源 VPC 与私有托管区域的关联，以及记录名称",
      "explanation": "可以确认 Resolver 能够引用的区域和名称。"
    },
    {
      "id": "C",
      "text": "不使用 DNS，而是将 IP 地址写入所有配置",
      "explanation": "这会使运维变更和故障排查变得困难。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "网络管理员正在评估一种配置，使 VPC 内的 EC2 能够解析注册在 Route 53 私有托管区域中的名称。请从以下配置中选择两个错误的配置。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "VPC 名称解析",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
