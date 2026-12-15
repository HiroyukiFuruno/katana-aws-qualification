## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 4df3a9c0e7318c416d65d8ba2262dd18258eeb557e195ffac31ff3a3b37fc936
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "将子网限制在 VPC 内，避免重叠",
  "prompt": "将 VPC 10.0.0.0/24 划分为 10.0.0.0/25 和 10.0.0.128/25。请选择一项正确的验证。",
  "choices": [
    {
      "id": "A",
      "text": "确认两者都在 VPC 内，并且彼此不重叠",
      "explanation": "正确。"
    },
    {
      "id": "B",
      "text": "通过路由表优先级解决重叠问题",
      "explanation": "不允许子网 CIDR 重叠。"
    },
    {
      "id": "C",
      "text": "仅根据名称判断包含关系",
      "explanation": "使用数值范围进行确认。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "VPC 子网基础知识",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
