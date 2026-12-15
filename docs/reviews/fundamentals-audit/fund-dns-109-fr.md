## fund-dns-109
- locale: fr
- revision: 2
- correct: B,C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 8aaff6bfa1297cb6c557f45f227e71ceb1fbd6bf3ded070738eebc6ddeed53ac
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Considérer que TLS est normal parce que DNS est normal",
      "explanation": "Les réponses DNS et la validation du certificat sont distinctes."
    },
    {
      "id": "B",
      "text": "Vérifier le contenu de la requête de vérification de l’état et les conditions de surveillance",
      "explanation": "Déterminer ce que vérifie la vérification de l’état."
    },
    {
      "id": "C",
      "text": "Vérifier séparément les conditions de vérification de l’état, ainsi que le nom, l’expiration du certificat et les paramètres TLS",
      "explanation": "Cela permet de distinguer les responsabilités de la surveillance et de TLS."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "Même si la vérification de l’état Route 53 est normale, les utilisateurs reçoivent des erreurs TLS. Sélectionnez deux éléments à vérifier.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Vérifications de l’état et routage Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "Périmètre de la vérification de l’état",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
