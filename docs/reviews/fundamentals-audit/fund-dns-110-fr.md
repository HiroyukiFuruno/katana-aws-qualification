## fund-dns-110
- locale: fr
- revision: 2
- correct: A,C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 9ac0e9fbf8163aa5a8b707b759c42054d4e39127d64956e8abb3a2eb2f8349b1
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Publier la zone privée sur l’ensemble d’Internet",
      "explanation": "Cela va à l’encontre de l’objectif d’une zone privée."
    },
    {
      "id": "B",
      "text": "Conserver une zone publique pour les utilisateurs externes",
      "explanation": "La résolution des noms pour les utilisateurs externes peut continuer."
    },
    {
      "id": "C",
      "text": "Attribuer une adresse IP fixe à chaque client",
      "explanation": "Cela fait perdre la gestion fournie par la résolution des noms."
    },
    {
      "id": "D",
      "text": "Vérifier l’association VPC de la zone hébergée privée et les réponses attendues à l’intérieur et à l’extérieur du VPC",
      "explanation": "Cela permet de séparer la portée des requêtes dans la conception."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "Il existe une zone hébergée publique et une zone hébergée privée portant le même nom, et vous souhaitez renvoyer une destination différente uniquement dans le VPC. Sélectionnez deux conceptions incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Frontière publique",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
