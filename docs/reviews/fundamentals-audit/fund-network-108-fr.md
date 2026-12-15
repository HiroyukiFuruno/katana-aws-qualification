## fund-network-108
- locale: fr
- revision: 2
- correct: B,D
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 475c5c3920f39e6116e4a62fdca0072b3bd3542acfcb129fd38ce5dfef48a8e1
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "Vérifier que le port de destination est en écoute et que le port est autorisé",
      "explanation": "Un refus indique qu’il faut vérifier l’écoute du service ou les conditions d’accessibilité."
    },
    {
      "id": "B",
      "text": "Décider que le redéploiement de l’application HTTP résoudra nécessairement le problème",
      "explanation": "Correct. Les éléments probants de la seule étape TCP ne permettent pas de conclure que l’application HTTP est à l’origine du problème."
    },
    {
      "id": "C",
      "text": "Enregistrer l’adresse IP, le port et la source de la connexion",
      "explanation": "Cela est nécessaire pour observer de nouveau les mêmes conditions."
    },
    {
      "id": "D",
      "text": "Exposer tous les ports à toutes les sources sans vérifier la portée nécessaire",
      "explanation": "Correct. Abandonner le principe du moindre privilège ne permet pas d’identifier la cause."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "L’équipe d’exploitation a confirmé que le nom de l’API de commande se résout vers l’adresse IP attendue, mais que la connexion TCP au port 443 est refusée. Aucune réponse HTTP n’est reçue. Sélectionnez deux approches d’investigation incorrectes pour la suite.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Étude d’un refus TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
