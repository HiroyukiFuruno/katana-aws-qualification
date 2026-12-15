## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: fr
- revision: 2
- correct: B
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 4a07c6ff7d51d42dd0574ac155c81e1baadeaced188b8893daf898547375948b
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Le TTL est la durée pendant laquelle un cache peut conserver une réponse",
  "prompt": "Après qu’un administrateur DNS a changé la destination, certains utilisateurs se connectent encore à l’ancienne adresse IP. Choisissez une raison pour laquelle raccourcir le TTL à ce moment-là ne fait pas disparaître immédiatement l’ancienne réponse.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 refuse la modification",
      "explanation": "Cela ne signifie pas nécessairement que la modification a été refusée."
    },
    {
      "id": "B",
      "text": "Le résolveur met en cache la réponse existante conformément à l’ancien TTL",
      "explanation": "Les caches existants restent présents jusqu’à l’expiration de l’ancien TTL."
    },
    {
      "id": "C",
      "text": "Les enregistrements A ne peuvent pas être modifiés",
      "explanation": "Les enregistrements A peuvent également être modifiés."
    },
    {
      "id": "D",
      "text": "Le certificat TLS fixe le DNS",
      "explanation": "TLS et la mise en cache DNS sont distincts."
    }
  ],
  "source": {
    "label": "Les paramètres DNS de Route 53 ne sont pas appliqués",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "Les caches existants restent présents jusqu’à l’expiration de l’ancien TTL.",
    "concept": "Impact de la modification du TTL"
  }
}
```
