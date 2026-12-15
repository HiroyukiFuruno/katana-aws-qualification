## fund-dns-107
- locale: fr
- revision: 3
- correct: A
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 90b1fa54364ef0a8ad6f062c74effd6d2c60081a47d904905fe050a642265ead
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Le serveur DNS faisant autorité est limité à 300 réponses.",
      "explanation": "Le TTL indique la durée de mise en cache en secondes. Il ne limite pas le nombre de requêtes DNS."
    },
    {
      "id": "B",
      "text": "Le résolveur DNS récursif peut normalement mettre la réponse en cache pendant 300 secondes au maximum.",
      "explanation": "Après l’expiration de la réponse mise en cache, le résolveur récupère à nouveau l’enregistrement lorsqu’il doit répondre à une nouvelle requête."
    },
    {
      "id": "C",
      "text": "Le TTL est indépendant du temps de réponse HTTP du serveur web.",
      "explanation": "Le TTL indique pendant combien de temps une réponse DNS peut être mise en cache. Il ne mesure pas la rapidité avec laquelle un serveur web répond aux requêtes HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "L’opérateur d’un site définit le TTL de l’enregistrement A du site sur 300. Un résolveur DNS récursif utilisé par les visiteurs récupère cet enregistrement. Quelle affirmation sur le TTL est incorrecte ?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bonnes pratiques DNS de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Signification du TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
