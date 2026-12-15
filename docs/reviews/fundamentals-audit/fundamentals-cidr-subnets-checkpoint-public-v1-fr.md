## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: 93ec7ce4636f18c07d37a78e644e505d312972b7675866d36d5303449220870a
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Vérifier les conditions de connectivité externe",
  "prompt": "L’instance EC2 possède une adresse IPv4 publique, mais aucune route vers un IGW ne figure dans la table de routage du sous-réseau. Choisissez une conclusion correcte.",
  "choices": [
    {
      "id": "A",
      "text": "Une adresse IPv4 publique seule ne suffit pas à satisfaire les conditions d’accès à Internet.",
      "explanation": "Correct. Une route vers un IGW est également nécessaire."
    },
    {
      "id": "B",
      "text": "Une route peut être créée uniquement avec une NACL.",
      "explanation": "Une NACL évalue les autorisations ; elle ne crée pas de routes."
    },
    {
      "id": "C",
      "text": "Modifier le CIDR permet de se passer d’un IGW.",
      "explanation": "La connectivité externe nécessite une route de passerelle appropriée."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Tables de routage des sous-réseaux",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
