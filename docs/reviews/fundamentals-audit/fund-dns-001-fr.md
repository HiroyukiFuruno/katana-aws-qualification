## fund-dns-001
- locale: fr
- revision: 3
- correct: B,C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 27542b21cbeb3c2dd9c57b101ab96e549123094a7bb249ee9be9ba295f7eb13e
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: public/private zoneやrecord typeを変えても authoritative DNS、resolver、health/routingの責務を分ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Renvoyer les informations de destination de connexion correspondant à un nom",
      "explanation": "Le DNS renvoie les réponses des enregistrements à partir des noms."
    },
    {
      "id": "B",
      "text": "Garantir la validité des certificats HTTPS",
      "explanation": "La vérification des certificats TLS est distincte du DNS."
    },
    {
      "id": "C",
      "text": "Terminer l’authentification de l’application",
      "explanation": "L’authentification relève de la responsabilité de l’application."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-001",
  "objectiveId": "resolution",
  "prompt": "Lorsqu’un utilisateur se connecte à www.example.com, sélectionnez deux affirmations incorrectes concernant le rôle du DNS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "Le rôle de la résolution de noms",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
