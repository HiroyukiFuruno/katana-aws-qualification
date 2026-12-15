## fund-cidr-103
- locale: de
- revision: 3
- correct: A,D
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: a809e20269c162dc093fd06b33a2de9ac20c9651a8b1a501141b9a24a9b893f1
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "Da es in 10.0.0.0/25 enthalten ist, überschneidet es sich mit dem vorhandenen Subnetz."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "Es liegt außerhalb des vorhandenen /25 und innerhalb der VPC."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "Es liegt außerhalb des vorhandenen /25 und innerhalb der VPC."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "Es liegt nicht innerhalb des 10.0.0.0/24 der VPC und kann daher dieser VPC nicht zugewiesen werden."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "Ein Designer fügt dem IPv4-CIDR 10.0.0.0/24 der VPC ein neues /26-Subnetz hinzu. 10.0.0.0/25 wird bereits verwendet. Wählen Sie zwei falsche Kandidaten für die Hinzufügung aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Grundlagen zu VPC-Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Zusätzliche Subnetze",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
