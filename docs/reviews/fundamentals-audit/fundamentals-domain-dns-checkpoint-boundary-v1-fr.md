## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: fr
- revision: 2
- correct: D
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 75e452c9855d1b8c3325cdc3b60e1e8c0c2ffa0577583455fcc8b26cd8833181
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Distinguer la résolution de noms des pannes après la connexion",
  "prompt": "Un technicien d’exploitation a confirmé avec dig que le site de commande se résout vers l’adresse IP attendue. Le navigateur affiche une erreur de certificat sur la connexion HTTPS. Choisissez une prochaine étape de diagnostic.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Supprimer l’enregistrement DNS",
      "explanation": "Cela interrompt la résolution de noms."
    },
    {
      "id": "B",
      "text": "Raccourcir le TTL",
      "explanation": "Cela ne corrige pas l’erreur de certificat existante."
    },
    {
      "id": "C",
      "text": "Arrêter Route 53",
      "explanation": "Cela ne permet pas d’isoler un problème situé en dehors du DNS."
    },
    {
      "id": "D",
      "text": "Vérifier le nom, la période de validité et les paramètres TLS du certificat présenté par la destination",
      "explanation": "Cela permet de vérifier la responsabilité TLS une fois la résolution DNS réussie."
    }
  ],
  "source": {
    "label": "Vérifications de l’état et routage Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "Cela permet de vérifier la responsabilité TLS une fois la résolution DNS réussie.",
    "concept": "DNS et TLS"
  }
}
```
