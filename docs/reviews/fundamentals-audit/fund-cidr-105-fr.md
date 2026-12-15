## fund-cidr-105
- locale: fr
- revision: 2
- correct: B
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: e340b62e5d3ac75fb398196c315414f2561fbb99d5004aec182bad4ba2d0c4a8
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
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
      "text": "64",
      "explanation": "Cinq adresses sont réservées."
    },
    {
      "id": "B",
      "text": "59",
      "explanation": "Correct. Soustrayez les 5 adresses réservées de 64."
    },
    {
      "id": "C",
      "text": "60",
      "explanation": "Incorrect, car les 4 premières adresses et la dernière adresse sont réservées."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "Un ingénieur de conception utilise un sous-réseau IPv4 /26 standard avec une plage d’adresses allouée par AWS. En excluant les adresses réservées par AWS, combien d’adresses IPv4 peuvent être attribuées à des ressources ? Sélectionnez un seul nombre correct.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Adresses IP réservées",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
