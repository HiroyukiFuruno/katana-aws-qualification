## fund-cidr-001
- locale: fr
- revision: 3
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: aa0113a6b35e018739c9ad879255ce93ccb1413c53cff328c213f0998de52629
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
      "text": "/26 correspond à une plage plus étroite que /24",
      "explanation": "Correct. /26 comporte 6 bits d’hôte et contient 64 adresses."
    },
    {
      "id": "B",
      "text": "/26 correspond à une plage plus large que /24",
      "explanation": "Plus la longueur du préfixe est grande, plus la plage d’adresses est étroite."
    },
    {
      "id": "C",
      "text": "Le préfixe représente un numéro de port.",
      "explanation": "Dans CIDR, le nombre qui suit la barre oblique indique le nombre de bits de la partie réseau."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "Un administrateur réseau compare les blocs CIDR IPv4 10.0.0.0/24 et 10.0.0.0/26, qui ont la même adresse de début. Sélectionnez une affirmation correcte concernant la relation entre les deux plages d’adresses.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Préfixe et plage",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
