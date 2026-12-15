## fund-cidr-102
- locale: fr
- revision: 2
- correct: B
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 09fc30184942dab6d96139533afc64f6366c1ac1e303aff398d0c92de544c835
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier que le CIDR candidat se trouve dans le CIDR du VPC",
      "explanation": "Un sous-réseau doit être inclus dans le VPC."
    },
    {
      "id": "B",
      "text": "Le même CIDR peut être utilisé si les AZ sont différentes",
      "explanation": "Correct. Les CIDR des sous-réseaux d’un même VPC ne peuvent pas se chevaucher, quelle que soit l’AZ."
    },
    {
      "id": "C",
      "text": "Comparer les adresses de début et de fin pour vérifier le chevauchement",
      "explanation": "Vérifiez les plages numériques."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "Un administrateur réseau crée des sous-réseaux dans deux zones de disponibilité du même VPC. Lors de l’attribution d’un CIDR IPv4 à chaque sous-réseau, sélectionnez une affirmation incorrecte.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Principes de base des sous-réseaux VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Aucun chevauchement",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
