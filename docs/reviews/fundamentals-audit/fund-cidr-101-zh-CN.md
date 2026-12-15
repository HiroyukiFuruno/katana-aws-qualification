## fund-cidr-101
- locale: zh-CN
- revision: 3
- correct: C
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: dd6d8d22d79bd73a9bf1232f9688b87046efb490de89d69b52e9d655440babe3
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
      "text": "/24 表示 256 个 IPv4 地址",
      "explanation": "这是 2 的 8 次方。"
    },
    {
      "id": "B",
      "text": "/26 表示 64 个 IPv4 地址",
      "explanation": "这是 2 的 6 次方。"
    },
    {
      "id": "C",
      "text": "两个连续的 /26 与 /24 具有相同的范围",
      "explanation": "两个相邻的 /26 合计包含 128 个地址。此范围相当于 /25，并不构成包含 256 个地址的整个 /24 范围。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "设计人员在 10.0.0.0/24 内分配了 10.0.0.0/26 和 10.0.0.64/26。在判断剩余部分是否可以用于另一个子网时，请选择一个关于 IPv4 CIDR 的错误说法。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "计算范围",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
