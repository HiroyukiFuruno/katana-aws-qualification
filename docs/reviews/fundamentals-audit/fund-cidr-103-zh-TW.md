## fund-cidr-103
- locale: zh-TW
- revision: 3
- correct: A,D
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 5f14fe0df752302fd822516df7721c4c0fb0c822e45ecd9a7c0994db6395d3e5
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "因為它包含在 10.0.0.0/25 中，所以會與現有子網路重疊。"
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "它位於現有 /25 的範圍外，且位於 VPC 範圍內。"
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "它位於現有 /25 的範圍外，且位於 VPC 範圍內。"
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "它不在 VPC 的 10.0.0.0/24 範圍內，因此無法指派給此 VPC。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "設計人員要在 VPC 的 IPv4 CIDR 10.0.0.0/24 中新增一個 /26 子網路。10.0.0.0/25 已在使用中。請選擇兩個錯誤的新增候選項目。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC 子網路基礎",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "新增子網路",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
