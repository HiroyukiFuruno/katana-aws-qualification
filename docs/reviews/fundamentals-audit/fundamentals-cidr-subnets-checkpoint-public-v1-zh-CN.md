## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 465cd9a449fcc8159fbfddca069989e8fb18da4e22c0acb0c179528fb683749a
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "确认可从外部连接的条件",
  "prompt": "EC2 具有公有 IPv4 地址，但子网的路由表中没有 IGW 路由。请选择一个正确的判断。",
  "choices": [
    {
      "id": "A",
      "text": "仅有公有 IPv4 地址并不能满足访问互联网的条件。",
      "explanation": "正确。还需要指向 IGW 的路由。"
    },
    {
      "id": "B",
      "text": "仅使用 NACL 就可以创建路由。",
      "explanation": "NACL 用于评估允许规则，不会创建路由。"
    },
    {
      "id": "C",
      "text": "更改 CIDR 后就不需要 IGW。",
      "explanation": "要从外部访问，必须有适当的网关路由。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "子网路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
