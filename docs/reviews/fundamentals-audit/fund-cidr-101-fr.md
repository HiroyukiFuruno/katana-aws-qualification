## fund-cidr-101
- locale: fr
- revision: 3
- correct: C
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: cb4f8d9ae6b1d4cf53c1e324e4f4592226818df7d8d31a12eb25a7e7f5e3c90d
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
      "text": "/24 représente 256 adresses IPv4",
      "explanation": "Il s’agit de 2 puissance 8."
    },
    {
      "id": "B",
      "text": "/26 représente 64 adresses IPv4",
      "explanation": "Il s’agit de 2 puissance 6."
    },
    {
      "id": "C",
      "text": "Deux blocs /26 consécutifs ont la même plage que /24",
      "explanation": "Deux blocs /26 adjacents contiennent au total 128 adresses. Cette plage correspond à /25 et ne constitue pas la totalité de la plage /24 de 256 adresses."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "Un concepteur a attribué 10.0.0.0/26 et 10.0.0.64/26 dans 10.0.0.0/24. Pour déterminer si le reste peut être utilisé pour un autre sous-réseau, sélectionnez une affirmation incorrecte concernant IPv4 CIDR.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Calcul de la plage",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
