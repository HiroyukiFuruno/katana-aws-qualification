## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: e4da3ccb6fb93300a255580485eefb74a35dbfd5337d532a4a6db60ab4d87c5c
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "L’IP est la destination ; le port est l’entrée du service",
  "prompt": "Un opérateur se connecte depuis le même appareil à une instance EC2. SSH réussit, mais la connexion HTTPS vers le port TCP 443 expire avant le traitement TLS. Quelle combinaison faut-il vérifier en premier ?",
  "choices": [
    {
      "id": "A",
      "text": "L’autorisation entrante du port TCP 443 et le fait que le serveur web écoute sur ce port.",
      "explanation": "SSH et HTTPS utilisent des ports différents. La réussite de SSH ne confirme ni l’autorisation de TCP 443 ni l’écoute du serveur web sur ce port."
    },
    {
      "id": "B",
      "text": "La date d’expiration et l’autorité émettrice du certificat HTTPS.",
      "explanation": "La connexion TCP n’est pas établie ; le traitement TLS, qui présente le certificat, n’a donc pas été atteint."
    },
    {
      "id": "C",
      "text": "Le code de réponse HTTP et la cible de la redirection.",
      "explanation": "La connexion TCP échoue avant toute réception d’une réponse HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Règles des groupes de sécurité Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
