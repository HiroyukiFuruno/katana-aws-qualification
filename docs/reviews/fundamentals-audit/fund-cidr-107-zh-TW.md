## fund-cidr-107
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 6a44fe9680fc2163159e2bca46432017c7bcb2ff7e2f37d8b1bf8faedae391d4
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "在位址不足時，將保留 IP 指派為 EC2 位址",
      "explanation": "正確。保留 IP 通常無法指派給資源。"
    },
    {
      "id": "B",
      "text": "估算所需 CIDR 時納入保留 IP 的數量",
      "explanation": "如此即可正確判斷可用位址數量。"
    },
    {
      "id": "C",
      "text": "保留位址的數量會影響 CIDR 容量規劃",
      "explanation": "它們會減少可用位址數量。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "在執行中的 VPC 中，營運工程師正在調查 IPv4 位址不足的問題。針對子網路中 AWS 保留的位址，請選取一項錯誤的處理方式。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "子網路 CIDR 區塊",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "保留位址的處理",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
