## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 83406ee39cdf6737057c2d31b42fe9cb4b4ba4e9a83e9bab5141e474548710c3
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "扣除 AWS 预留 IP 地址后确定容量",
  "prompt": "使用 AWS IPv4 /28 子网。请选择一项正确的可用地址数量估算。",
  "choices": [
    {
      "id": "A",
      "text": "从 16 个地址中扣除 5 个预留地址",
      "explanation": "正确。"
    },
    {
      "id": "B",
      "text": "将 16 个地址全部分配给 EC2",
      "explanation": "必须排除预留 IP 地址。"
    },
    {
      "id": "C",
      "text": "预留地址数量由路由表数量决定",
      "explanation": "预留是 IPv4 子网的一项规则。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
