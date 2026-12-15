## fund-cidr-101
- locale: zh-TW
- revision: 3
- correct: C
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: ff5e266c55329bbdbe0f4900ece119a8af9126db223597380274791ad48914c9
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
      "text": "/24 代表 256 個 IPv4 位址",
      "explanation": "這是 2 的 8 次方。"
    },
    {
      "id": "B",
      "text": "/26 代表 64 個 IPv4 位址",
      "explanation": "這是 2 的 6 次方。"
    },
    {
      "id": "C",
      "text": "兩個連續的 /26 具有與 /24 相同的範圍",
      "explanation": "兩個相鄰的 /26 合計包含 128 個位址。此範圍相當於 /25，並不構成包含 256 個位址的整個 /24 範圍。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "設計人員在 10.0.0.0/24 內指派了 10.0.0.0/26 和 10.0.0.64/26。在判斷剩餘部分是否可用於另一個子網路時，請選取一個關於 IPv4 CIDR 的錯誤說法。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "子網路 CIDR 區塊",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "計算範圍",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
