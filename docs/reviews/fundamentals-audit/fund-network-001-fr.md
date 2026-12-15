## fund-network-001
- locale: fr
- revision: 3
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 7cd4c95a12ce483654a5b85e729f833a1d3e57cd0be9e5a4d4310251438a0e98
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Le point d’entrée du service de destination sur la même adresse IP",
      "explanation": "Correct. Le port et le protocole distinguent le point d’entrée du service."
    },
    {
      "id": "B",
      "text": "La destination sur le réseau atteinte par le paquet",
      "explanation": "L’adresse IP sert à identifier la destination."
    },
    {
      "id": "C",
      "text": "La période de validité du certificat TLS",
      "explanation": "La date d’expiration du certificat fait partie des éléments vérifiés par TLS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "Un responsable des opérations vérifie SSH et HTTPS sur la même adresse IP d’une seule instance EC2. L’adresse IP seule ne permettant pas de les distinguer, sélectionnez un élément qui peut être distingué par le numéro de port.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Adresses IP et ports",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
