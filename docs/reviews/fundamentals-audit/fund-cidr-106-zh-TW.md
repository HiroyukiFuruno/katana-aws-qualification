## fund-cidr-106
- locale: zh-TW
- revision: 2
- correct: A,C
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 05e6912c9110e56c606079280739d730f16cf394aa54cfeb05c607b9c9e64672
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
      "text": "將 AWS 保留的 IP 加入所需數量，再選擇 CIDR",
      "explanation": "正確。應根據可用位址數量進行判斷。"
    },
    {
      "id": "B",
      "text": "/27 有 32 個位址，因此忽略保留位址後即可使用 50 個位址",
      "explanation": "即使按總數計算，位址也不足。"
    },
    {
      "id": "C",
      "text": "確認 /26 中的 59 個可用位址和餘裕",
      "explanation": "正確。"
    },
    {
      "id": "D",
      "text": "保留 IP 只在通訊時需要，因此將其排除在設計之外",
      "explanation": "這些位址無法指派，因此必須納入規劃。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "平台工程師計畫在某個子網路中使用最多 50 個 IPv4 位址。未確定未來的增加數量。在決定新子網路的大小之前，應採取哪些行動？請選取兩項。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "子網路 CIDR 區塊",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "容量估算",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
