## fund-cidr-104
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 300e22e9207a9b3fe5a6a1a983a09be8a93267c10c38e9bc5a2ff91d0ab81b94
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
      "text": "Vollständig innerhalb des VPC-CIDR liegen",
      "explanation": "Richtig."
    },
    {
      "id": "B",
      "text": "Sich nicht mit vorhandenen Subnetzen überschneiden",
      "explanation": "Richtig."
    },
    {
      "id": "C",
      "text": "Einen anderen Subnetznamen als die vorhandenen Namen haben",
      "explanation": "Ein Name beseitigt keine CIDR-Überschneidung."
    },
    {
      "id": "D",
      "text": "Eine separate Routing-Tabelle haben",
      "explanation": "Eine Routing-Tabelle bestimmt nicht, ob ein CIDR gültig ist."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "Ein Netzwerkadministrator weist einer VPC ein weiteres Subnetz zu und behält die vorhandenen Subnetze bei. Wählen Sie zwei Bedingungen aus, die das vorgeschlagene IPv4-CIDR erfüllen muss.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "Grundlagen zu VPC-Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Reihenfolge der Planung",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
