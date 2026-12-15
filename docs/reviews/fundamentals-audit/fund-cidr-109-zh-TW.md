## fund-cidr-109
- locale: zh-TW
- revision: 2
- correct: B,D
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 2ece5e0e007d96a989234a7562cb8fd652184c99ef44f5458a5984c749c43704
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "檢查相關路由表中的 IGW 路由",
      "explanation": "這會檢查可達性條件。"
    },
    {
      "id": "B",
      "text": "因為子網路名稱是 public，所以不查看路由表",
      "explanation": "正確。名稱不能作為依據。"
    },
    {
      "id": "C",
      "text": "檢查對 443 連接埠的允許規則和服務監聽",
      "explanation": "這是路由之外的必要條件。"
    },
    {
      "id": "D",
      "text": "只查看 CIDR，不檢查連接埠和監聽",
      "explanation": "正確。僅憑 CIDR 無法滿足連線條件。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "維運管理員正在調查：為什麼無法從網際網路透過 HTTPS 連線到具有公有 IPv4 位址的 EC2 上的 Web 應用程式。請選擇兩個錯誤的調查方針。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "調查無法公開存取的問題",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
