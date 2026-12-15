## fund-cidr-002
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: cff3710743c0b33b948f0de4cb80b7323e418c05c3d4e6fa943568ce48d568db
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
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
      "text": "/25",
      "explanation": "/25 将其二等分。"
    },
    {
      "id": "B",
      "text": "/26",
      "explanation": "正确。它将范围四等分，每份包含 64 个地址。"
    },
    {
      "id": "C",
      "text": "/24",
      "explanation": "它没有进行划分。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-002",
  "objectiveId": "cidr",
  "prompt": "设计人员希望将分配给 VPC 的 10.0.0.0/24 完全划分为四个互不重叠且大小相同的子网。请选择每个子网的一个正确前缀长度。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "四等分",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
