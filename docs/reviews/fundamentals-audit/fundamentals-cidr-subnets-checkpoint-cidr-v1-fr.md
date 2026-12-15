## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 129dcc4fda00f66d1b35a08fe82154265955e283d7a8dc690666472050157fd2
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "La longueur du préfixe détermine la plage d’adresses",
  "prompt": "Divisez 10.0.0.0/24 en /26. Sélectionnez une affirmation correcte.",
  "choices": [
    {
      "id": "A",
      "text": "Chaque /26 comporte 64 adresses et peut être placé de manière contiguë",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Chaque /26 comporte 256 adresses et se chevauche",
      "explanation": "Un /26 comporte 64 adresses."
    },
    {
      "id": "C",
      "text": "Modifier la longueur du préfixe ne modifie pas la plage d’adresses.",
      "explanation": "Elle détermine la longueur de la partie hôte."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
