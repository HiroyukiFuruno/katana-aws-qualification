## fund-dns-002
- locale: fr
- revision: 3
- correct: A,C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: b9c636eba3903d29734b1f3534a8b5bbc8ede5339a2d5e4b42724a4845523327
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
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Permettre la résolution de la zone hébergée privée depuis l’ensemble d’Internet",
      "explanation": "Une zone hébergée privée sert à la résolution de noms au sein des VPC qui lui sont associés."
    },
    {
      "id": "B",
      "text": "Vérifier l’association entre le VPC à l’origine de la requête et la zone hébergée privée, ainsi que le nom de l’enregistrement",
      "explanation": "Vous pouvez vérifier la zone et le nom auxquels le Resolver peut accéder."
    },
    {
      "id": "C",
      "text": "Écrire des adresses IP dans toutes les configurations sans utiliser le DNS",
      "explanation": "Cela rend les changements opérationnels et le dépannage difficiles."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "Un administrateur réseau évalue une configuration permettant de résoudre, depuis des instances EC2 dans un VPC, des noms enregistrés dans une zone hébergée privée Route 53. Sélectionnez deux configurations incorrectes parmi les suivantes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Résolution de noms de VPC",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
