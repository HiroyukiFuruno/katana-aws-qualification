## fund-cidr-103
- locale: fr
- revision: 3
- correct: A,D
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 2b7076ae31018cb472255b042f88ac9b2f69649d44ff499b35c4d0488b334898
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
      "text": "10.0.0.64/26",
      "explanation": "Comme il est inclus dans 10.0.0.0/25, il chevauche le sous-réseau existant."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "Il se trouve en dehors du /25 existant et tient dans le VPC."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "Il se trouve en dehors du /25 existant et tient dans le VPC."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "Il ne tient pas dans le 10.0.0.0/24 du VPC ; il ne peut donc pas être attribué à ce VPC."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "Un concepteur ajoute un nouveau sous-réseau /26 au CIDR IPv4 du VPC 10.0.0.0/24. 10.0.0.0/25 est déjà utilisé. Sélectionnez deux candidats incorrects pour cet ajout.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Principes de base des sous-réseaux VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Sous-réseaux supplémentaires",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
