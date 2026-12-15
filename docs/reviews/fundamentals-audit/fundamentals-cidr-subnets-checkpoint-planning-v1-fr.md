## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 795f237dfae94f7d4da74af007f4038b63e788fc2636891b56395da48bf1cb48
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Gardez les sous-réseaux dans le VPC et évitez les chevauchements",
  "prompt": "Divisez le VPC 10.0.0.0/24 en 10.0.0.0/25 et 10.0.0.128/25. Sélectionnez une vérification correcte.",
  "choices": [
    {
      "id": "A",
      "text": "Vérifiez que les deux se trouvent dans le VPC et ne se chevauchent pas",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Le chevauchement est résolu par la priorité de la table de routage",
      "explanation": "Le chevauchement des CIDR de sous-réseaux n’est pas autorisé."
    },
    {
      "id": "C",
      "text": "Déterminez l’inclusion à partir du seul nom",
      "explanation": "Vérifiez à l’aide des plages numériques."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Principes de base des sous-réseaux VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
