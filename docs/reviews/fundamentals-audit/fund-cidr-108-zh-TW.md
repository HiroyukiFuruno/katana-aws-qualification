## fund-cidr-108
- locale: zh-TW
- revision: 2
- correct: A,B
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 95c455f547ea3acd35ac8730e71fea6044681fa66b5cbebde005126c81f16aa3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "子網路路由表中存在指向 IGW 的對外路由",
      "explanation": "正確。IGW 是路由目標。"
    },
    {
      "id": "B",
      "text": "EC2 具有公有 IPv4 位址或 Elastic IP",
      "explanation": "正確。透過 IGW 實現 IPv4 可達性需要此條件。"
    },
    {
      "id": "C",
      "text": "子網路名稱為 public",
      "explanation": "名稱不會決定可達性。"
    },
    {
      "id": "D",
      "text": "CIDR 為 10.0.0.0/24",
      "explanation": "僅憑 CIDR 中的數字無法決定是否公開。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Web 管理員允許網際網路上的使用者透過 IPv4，從網際網路直接對 EC2 建立 HTTPS 連線。應用程式的監聽與通訊許可已設定完成。請選擇兩個必要的位址與路由條件。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "子網路路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "公開存取條件",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
