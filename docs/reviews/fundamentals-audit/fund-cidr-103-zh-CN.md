## fund-cidr-103
- locale: zh-CN
- revision: 3
- correct: A,D
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: c27600c985431798d5a870a7a1992bb773d4c9ce9427c1cdfa8ad00ed08a9e82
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
      "text": "10.0.0.64/26",
      "explanation": "因为它包含在 10.0.0.0/25 中，所以会与现有子网重叠。"
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "它位于现有 /25 范围之外，并且在 VPC 范围内。"
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "它位于现有 /25 范围之外，并且在 VPC 范围内。"
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "它不在 VPC 的 10.0.0.0/24 范围内，因此无法分配给此 VPC。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "设计人员要在 VPC 的 IPv4 CIDR 10.0.0.0/24 中添加一个新的 /26 子网。10.0.0.0/25 已在使用。请从可添加的候选项中选择两项错误的选项。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC 子网基础",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "添加子网",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
