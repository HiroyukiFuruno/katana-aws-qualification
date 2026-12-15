## fund-cidr-110
- locale: zh-TW
- revision: 2
- correct: B,C
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: 675bdb8eeb96c6e3222609d6939aa6232497974ae41238fb41aee885a68ea436
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "僅將必要的入口放入公開路由，並個別設計其他層的對外需求",
      "explanation": "限制公開入口，並個別考量內部層的對外通訊，這項判斷是適當的。"
    },
    {
      "id": "B",
      "text": "只要存在 IGW 路由，就不需要安全群組",
      "explanation": "路由與通訊許可是不同的條件。"
    },
    {
      "id": "C",
      "text": "僅憑 private 這個名稱就能防止外部存取",
      "explanation": "必須檢查路由、位址和許可。"
    },
    {
      "id": "D",
      "text": "為 Web 層提供公開路由，並只允許資料庫層所需的內部通訊。",
      "explanation": "這會將使用者的直接連線限制在 Web 層，並避免公開資料庫層。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "架構師將公開 Web 層、內部應用程式層和資料庫層這三層部署在 VPC 中。只有 Web 層需要接受來自網際網路的直接連線。請選擇兩個不符合此要求的判斷。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "子網路路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "分層公開範圍",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
