## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 0a96b4464704b1ed7c0c748fcb19eceb2f6759f0066036a4e0c0c6e4efd4f421
- question SHA: b9521fb295bbe23197f1bc53285f41ef41315ffdd1d12e4e51037b5a783f9fe7
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "確認可從外部連線的條件",
  "prompt": "EC2 具有公有 IPv4 位址，但子網路由表中沒有 IGW 路由。請選擇一個正確的判斷。",
  "choices": [
    {
      "id": "A",
      "text": "僅有公有 IPv4 位址並不足以滿足連線至網際網路的條件。",
      "explanation": "正確。還需要通往 IGW 的路由。"
    },
    {
      "id": "B",
      "text": "只使用 NACL 就能建立路由。",
      "explanation": "NACL 會評估允許規則，但不會建立路由。"
    },
    {
      "id": "C",
      "text": "變更 CIDR 後即可不需要 IGW。",
      "explanation": "從外部連線需要適當的閘道路由。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "子網路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
