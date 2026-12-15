## fund-cidr-107
- locale: fr
- revision: 2
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 26b47fbd358732938c829a05547700d85de1e2c9a0288e694b99146e6abad1f3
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
      "text": "Attribuer une adresse IP réservée comme adresse EC2 lorsque les adresses sont insuffisantes",
      "explanation": "Correct. Les adresses IP réservées ne peuvent généralement pas être attribuées à des ressources."
    },
    {
      "id": "B",
      "text": "Estimer le CIDR requis en incluant le nombre d’adresses IP réservées",
      "explanation": "Cela permet de déterminer correctement le nombre d’adresses disponibles."
    },
    {
      "id": "C",
      "text": "Le nombre d’adresses réservées influe sur la planification de la capacité CIDR",
      "explanation": "Elles réduisent le nombre d’adresses disponibles."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "Dans un VPC en fonctionnement, un ingénieur d’exploitation étudie une pénurie d’adresses IPv4. Concernant les adresses réservées par AWS dans un sous-réseau, sélectionnez une action incorrecte.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Gestion des adresses réservées",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
