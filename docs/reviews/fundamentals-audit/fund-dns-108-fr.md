## fund-dns-108
- locale: fr
- revision: 2
- correct: B
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 409aa7ce9cd8772970f4434fa820a2ea92343d531ff7ee5891faebe9b45c96f3
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Examiner la configuration de l’origine CloudFront pour vérifier que le nom d’hôte de destination, le protocole et le port sont corrects.",
      "explanation": "Puisque la requête est bien parvenue à CloudFront depuis le client, examiner les conditions de connexion entre CloudFront et l’origine."
    },
    {
      "id": "B",
      "text": "Recréer l’enregistrement DNS utilisé par les clients et ne pas examiner les communications entre CloudFront et l’origine.",
      "explanation": "Le nom utilisé par les clients a déjà été résolu correctement. Pour rechercher la cause du 502, vérifier les réponses de CloudFront et de l’origine."
    },
    {
      "id": "C",
      "text": "Consigner l’heure de l’incident et l’identifiant de la requête, puis comparer la réponse de CloudFront avec les journaux côté origine.",
      "explanation": "Le suivi de l’enregistrement de la requête concernée aide à déterminer si elle est parvenue à la destination et quelle partie a renvoyé la réponse."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Un responsable web a confirmé que le nom d’hôte du site de commandes est résolu vers CloudFront comme prévu. Le navigateur reçoit une réponse HTTP 502 de CloudFront. Sélectionnez une approche d’investigation incorrecte à ce stade.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Concepts d’Amazon Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS et HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
