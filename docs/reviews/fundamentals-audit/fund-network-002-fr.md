## fund-network-002
- locale: fr
- revision: 3
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 045e8b189d91802b5d3bcf7e924de169eb82395aa2c1a95318c48eee7fa846d0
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
      "text": "L’autorisation pour le port 443 et l’écoute du service sur ce port",
      "explanation": "Correct. L’accessibilité de l’adresse IP, ainsi que l’autorisation et l’écoute sur un port donné, doivent être vérifiées séparément."
    },
    {
      "id": "B",
      "text": "Uniquement le nom du compartiment S3",
      "explanation": "Le nom du compartiment n’indique pas que le service cible est en écoute sur un port."
    },
    {
      "id": "C",
      "text": "Uniquement la rotation de la clé KMS",
      "explanation": "La gestion des clés KMS ne permet pas de vérifier ce point d’entrée de service TCP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "Un responsable des opérations cherche pourquoi le protocole SSH fourni par la même instance EC2 est accessible, mais pas le protocole HTTPS sur le port 443. Après avoir confirmé que l’adresse est accessible, choisissez le prochain élément à examiner.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Vérifier le point d’entrée du service",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
