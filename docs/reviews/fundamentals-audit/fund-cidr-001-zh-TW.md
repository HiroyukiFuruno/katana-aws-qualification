## fund-cidr-001
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: df2b1aff10ea1f9fed55f9c76131efe72c7b958c536a4020053fa4955f94a80f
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
      "text": "/26 的範圍比 /24 窄",
      "explanation": "正確。/26 有 6 個主機位元，包含 64 個位址。"
    },
    {
      "id": "B",
      "text": "/26 的範圍比 /24 寬",
      "explanation": "前綴長度越長，位址範圍越窄。"
    },
    {
      "id": "C",
      "text": "前綴代表連接埠號碼。",
      "explanation": "CIDR 中斜線後的數字表示網路部分的位元數。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "網路管理員正在比較具有相同起始位址的 IPv4 CIDR 區塊 10.0.0.0/24 和 10.0.0.0/26。請選取一個關於這兩個位址範圍關係的正確說法。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "子網路 CIDR 區塊",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "前綴與範圍",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
