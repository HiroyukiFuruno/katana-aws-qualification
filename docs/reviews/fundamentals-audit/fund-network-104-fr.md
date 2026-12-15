## fund-network-104
- locale: fr
- revision: 3
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 687cb3c1970d2fa310a6f7d98d04a6b2f66608c2c8abfbc760fb06f35516f704
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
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
      "text": "La connexion TLS a été établie et le composant ayant renvoyé la réponse HTTP a indiqué que la ressource demandée était introuvable.",
      "explanation": "Correct. 404 est une réponse HTTP, et non un échec TLS."
    },
    {
      "id": "B",
      "text": "La validation du certificat TLS a échoué parce qu’il y a eu une réponse 404",
      "explanation": "Recevoir une réponse HTTP 404 signifie généralement que l’étape TLS a été franchie."
    },
    {
      "id": "C",
      "text": "Modifier uniquement le DNS résoudra forcément la réponse 404",
      "explanation": "Le routage HTTP ou les ressources de l’application après la réussite du DNS peuvent être en cause."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-104",
  "objectiveId": "http-tls",
  "prompt": "Un développeur qui vérifie une connexion dans un navigateur reçoit une réponse HTTP 404 après la fin de la négociation TLS. Sélectionnez une conclusion que l’on peut tirer de ce résultat.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide de l’utilisateur d’AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "TLS et HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
