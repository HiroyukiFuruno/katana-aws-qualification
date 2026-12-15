## fund-cidr-108
- locale: fr
- revision: 2
- correct: A,B
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: bd11ffc90d285241beba0056ae689b473f58e4ad4c9586b221df6ef3ce3af5ea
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "La table de routage du sous-réseau contient une route sortante vers l’IGW",
      "explanation": "Correct. L’IGW est la cible de la route."
    },
    {
      "id": "B",
      "text": "EC2 possède une adresse IPv4 publique ou une Elastic IP",
      "explanation": "Correct. Cela est nécessaire pour la joignabilité IPv4 via l’IGW."
    },
    {
      "id": "C",
      "text": "Le nom du sous-réseau est public",
      "explanation": "Un nom ne détermine pas la joignabilité."
    },
    {
      "id": "D",
      "text": "Le CIDR est 10.0.0.0/24",
      "explanation": "Les chiffres du CIDR seuls ne déterminent pas l’exposition publique."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Un administrateur Web accepte des connexions HTTPS directes via IPv4 depuis des utilisateurs sur Internet vers EC2. L’écoute de l’application et les autorisations de communication sont déjà configurées. Sélectionnez deux conditions d’adressage et de routage requises.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tables de routage des sous-réseaux",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Conditions d’accès public",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
