## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 1f4d70650b2597d30cae231aac2f611d4e291669c61347ab521a7b2695119f08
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
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Déterminez la capacité après avoir soustrait les adresses IP réservées par AWS",
  "prompt": "Utilisez un sous-réseau IPv4 /28 AWS. Sélectionnez une estimation correcte du nombre d’adresses disponibles.",
  "choices": [
    {
      "id": "A",
      "text": "Soustrayez les 5 adresses réservées des 16",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Attribuez les 16 adresses à EC2",
      "explanation": "Les adresses IP réservées doivent être exclues."
    },
    {
      "id": "C",
      "text": "Le nombre d’adresses réservées est déterminé par le nombre de tables de routage",
      "explanation": "Les réservations sont une règle des sous-réseaux IPv4."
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
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
