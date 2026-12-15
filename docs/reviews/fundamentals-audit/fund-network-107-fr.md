## fund-network-107
- locale: fr
- revision: 2
- correct: A,B
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 9db754208f8954b5bd649c92435f5de76b050c3fb55df268c390119d504c8128
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Le nom interrogé et l’adresse IP renvoyée par le DNS",
      "explanation": "Correct. Cela permet de fixer la destination des communications suivantes."
    },
    {
      "id": "B",
      "text": "Jusqu’où la communication est parvenue entre la connexion TCP, la validation TLS et la réponse HTTP",
      "explanation": "Correct. Cela permet de déterminer plus précisément la première étape de l’échec."
    },
    {
      "id": "C",
      "text": "Le résultat de l’ouverture de tous les ports parce que la cause était inconnue",
      "explanation": "L’ouverture de tous les ports réduit la sécurité et rend les éléments probants du diagnostic ambigus."
    },
    {
      "id": "D",
      "text": "Noter uniquement si l’opération a réussi, sans enregistrer le nom ni le port",
      "explanation": "Sans conditions de reproduction, il est impossible de comparer les résultats après une modification."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "Un utilisateur ne parvient pas à ouvrir le site de commande orders.example. L’équipe d’exploitation ne sait pas encore à quelle étape de la communication le problème s’est produit. Sélectionnez deux informations à utiliser pour le premier diagnostic.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Diagnostic par étapes",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
