## fund-dns-110
- locale: zh-CN
- revision: 2
- correct: A,C
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 65cebe5056a3fece0f76b12570fed8e7a4b348c04093403ca9c1a8954ad19466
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
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "将私有区域公开到整个互联网",
      "explanation": "这与私有区域的目的相违背。"
    },
    {
      "id": "B",
      "text": "为外部用户保留公有区域",
      "explanation": "可以继续为外部用户提供名称解析。"
    },
    {
      "id": "C",
      "text": "为所有客户端固定 IP",
      "explanation": "这会失去通过名称解析进行管理的能力。"
    },
    {
      "id": "D",
      "text": "确认私有托管区域的 VPC 关联，以及 VPC 内外所期望的响应",
      "explanation": "这样可以在设计中区分查询范围。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "存在名称相同的公有托管区域和私有托管区域，并且希望仅在 VPC 内返回不同的目标位置。请选择两项错误的设计。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "公开边界",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
