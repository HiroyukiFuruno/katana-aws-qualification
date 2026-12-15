## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 330923226cd4789ac3449c82cd995b73f20d96078f5b58e189299109c3167a31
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "前綴長度決定位址範圍",
  "prompt": "將 10.0.0.0/24 劃分為 /26。請選擇一項正確的說明。",
  "choices": [
    {
      "id": "A",
      "text": "每個 /26 包含 64 個位址，而且可以相鄰排列",
      "explanation": "正確。"
    },
    {
      "id": "B",
      "text": "每個 /26 包含 256 個位址，而且會重疊",
      "explanation": "/26 包含 64 個位址。"
    },
    {
      "id": "C",
      "text": "即使變更前綴長度，位址範圍也不會改變。",
      "explanation": "它決定主機部分的長度。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "子網路 CIDR 區塊",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
