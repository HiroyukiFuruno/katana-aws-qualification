## fund-cidr-104
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 0bc1c56a9bd6cd857c6b4e4a97b0fdd836a5bba12884e5e8a2b09c81bb1c9f89
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html|https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html=>https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。 AWS補助資料本文でsubnet sizing/IGW/security groupの直接事実を確認し、CIDR設計・route適用のシナリオ推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "完全包含在 VPC CIDR 内",
      "explanation": "正确。"
    },
    {
      "id": "B",
      "text": "不与现有子网重叠",
      "explanation": "正确。"
    },
    {
      "id": "C",
      "text": "子网名称与现有名称不同",
      "explanation": "名称无法消除 CIDR 重叠。"
    },
    {
      "id": "D",
      "text": "使用不同的路由表",
      "explanation": "路由表不决定 CIDR 是否有效。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "网络管理员要在保留现有子网的同时，为 VPC 分配另一个子网。请选出候选 IPv4 CIDR 必须满足的两个条件。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "VPC 子网基础",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "规划顺序",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
