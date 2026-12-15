## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: ed77689dd19c8b78eb75fc671ea6137d836d0e2c4f754ad84e155e9696d2d901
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS gère le canal de communication, tandis que HTTP gère la sémantique de l’application",
  "prompt": "L’utilisateur ouvre /products/42 sur un site marchand. La connexion TLS est établie et le serveur web renvoie HTTP 404. Où faut-il chercher en premier ?",
  "choices": [
    {
      "id": "A",
      "text": "Le routage correspondant à /products/42 et l’existence de la page produit demandée.",
      "explanation": "HTTP 404 est le résultat d’une réponse du serveur à une requête HTTP. Vérifiez le routage du chemin demandé et la page produit concernée."
    },
    {
      "id": "B",
      "text": "La date d’expiration et l’autorité émettrice du certificat TLS.",
      "explanation": "TLS est établi ; ce n’est donc pas le premier point à examiner pour cette erreur HTTP 404."
    },
    {
      "id": "C",
      "text": "Si le navigateur a échoué à résoudre le nom DNS.",
      "explanation": "Le serveur qui renvoie la réponse HTTP a été atteint. L’échec de résolution n’est donc pas la première hypothèse."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guide de l’utilisateur d’AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
