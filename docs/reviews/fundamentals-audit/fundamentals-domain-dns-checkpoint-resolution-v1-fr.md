## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: d24f520ff308565eedfaba062069ac868876ac380faeb2da5367b3a7edc2f164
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Jusqu’à ce que DNS renvoie l’enregistrement correspondant au nom de domaine",
  "prompt": "Un administrateur réseau cherche pourquoi internal.example.com ne peut pas être résolu par une instance EC2 dans le VPC. Sélectionnez une information à vérifier en premier.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Vérifier l’association entre le VPC à l’origine de la requête et la zone hébergée privée, ainsi que le nom de l’enregistrement",
      "explanation": "Cela permet de vérifier la portée de recherche du Resolver et le nom cible."
    },
    {
      "id": "B",
      "text": "Réémettre le certificat",
      "explanation": "Cela n’est pas directement lié au problème qui précède la résolution DNS."
    },
    {
      "id": "C",
      "text": "Définir le TTL sur 0",
      "explanation": "Cela ne corrige pas une association ou un enregistrement manquant."
    },
    {
      "id": "D",
      "text": "Ajouter sans condition le même enregistrement à la zone publique",
      "explanation": "Cela modifie la frontière de conception du nom privé."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Cela permet de vérifier la portée de recherche du Resolver et le nom cible.",
    "concept": "Résolution DNS privée"
  }
}
```
