## fund-dns-106
- locale: fr
- revision: 3
- correct: B,C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 9b4078949a93f9e61a47c98f12d758905628b5bb217d4d8b45fb1b144e36c7dd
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
- condition-change: 条件変更: resolver構成を変えてもDNS best practiceの冗長性・監視・権限分離を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Raccourcir uniquement le TTL immédiatement après le basculement.",
      "explanation": "Les caches utilisant l’ancien TTL resteront présents."
    },
    {
      "id": "B",
      "text": "Continuer à faire fonctionner l’ancienne destination après le basculement jusqu’à ce que les réponses DNS de l’ancienne destination arrivent à expiration dans le cache.",
      "explanation": "Cela permet aux utilisateurs qui utilisent les anciennes réponses de rester connectés."
    },
    {
      "id": "C",
      "text": "Avant le basculement, vérifier le TTL actuel, le raccourcir, puis attendre l’expiration des caches enregistrés avec l’ancien TTL plus long.",
      "explanation": "Même si le TTL est raccourci à l’avance, l’heure d’expiration des caches enregistrés avec l’ancien TTL ne change pas immédiatement."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "L’équipe chargée de l’exploitation d’un site de vente en ligne modifiera les enregistrements DNS de Route 53 le lendemain afin de basculer vers une nouvelle destination. Elle souhaite également maintenir la connexion des utilisateurs dont le cache contient les réponses DNS de l’ancienne destination. Sélectionnez deux actions correctes pour le plan de basculement.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bonnes pratiques DNS de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL avant le basculement",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
