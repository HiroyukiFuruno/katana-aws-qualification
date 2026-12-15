## fund-cidr-106
- locale: fr
- revision: 2
- correct: A,C
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: a3aac148881032b06b03b9a27c5a7d1302d6ca17e64c3f2bb9d4ee6296d35a8b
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
      "text": "Ajouter les adresses IP réservées par AWS au nombre requis, puis choisir le CIDR",
      "explanation": "Correct. Il faut se baser sur le nombre d’adresses disponibles."
    },
    {
      "id": "B",
      "text": "Comme /27 comporte 32 adresses, il est possible d’en utiliser 50 si les adresses réservées sont ignorées",
      "explanation": "Même le nombre total d’adresses est insuffisant."
    },
    {
      "id": "C",
      "text": "Vérifier les 59 adresses disponibles dans /26 et la marge restante",
      "explanation": "Correct."
    },
    {
      "id": "D",
      "text": "Exclure les adresses IP réservées de la conception, car elles sont nécessaires uniquement pendant les communications",
      "explanation": "Elles ne peuvent pas être attribuées et doivent donc être prises en compte dans le plan."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "Un ingénieur de plateforme prévoit d’utiliser jusqu’à 50 adresses IPv4 dans un sous-réseau. L’ampleur de la croissance future n’est pas déterminée. Sélectionnez deux actions à effectuer avant de choisir la taille du nouveau sous-réseau.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocs CIDR de sous-réseau",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Estimation de capacité",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
