## fund-cidr-105
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: b4719a84674fdfc4c9756e336be000d5bf9b061f3951e2f3acbcfcd10cd7d288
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
      "text": "64 个",
      "explanation": "有 5 个地址被预留。"
    },
    {
      "id": "B",
      "text": "59 个",
      "explanation": "正确。用 64 个地址减去 5 个预留地址。"
    },
    {
      "id": "C",
      "text": "60 个",
      "explanation": "不正确，因为前 4 个地址和最后 1 个地址会被预留。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "设计工程师使用一个由 AWS 分配地址范围的常规 IPv4 /26 子网。扣除 AWS 预留的地址后，可以分配给资源的 IPv4 地址有多少个？请选择一个正确的数量。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "预留 IP",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
