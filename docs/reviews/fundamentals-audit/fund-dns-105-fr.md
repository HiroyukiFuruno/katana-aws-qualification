## fund-dns-105
- locale: fr
- revision: 2
- correct: A
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 584263faf56ef6763bdf558b2870277a7388966633a1f0f55c50e6a1ef1df807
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Le résolveur peut mettre en cache l’ancienne réponse conformément à l’ancien TTL",
      "explanation": "Les caches existants restent présents jusqu’à l’expiration de l’ancien TTL."
    },
    {
      "id": "B",
      "text": "Une modification DNS est toujours répercutée immédiatement pour tous les utilisateurs",
      "explanation": "Cela ignore le cache du résolveur."
    },
    {
      "id": "C",
      "text": "Modifier le TTL supprime immédiatement les caches existants",
      "explanation": "Le TTL défini après la modification n’efface pas les caches existants."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "Un administrateur DNS a modifié l’adresse IP de destination de api.example.com. Le DNS faisant autorité renvoie la nouvelle valeur, mais certains utilisateurs se connectent encore à l’ancienne adresse IP. Sélectionnez une raison possible.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Paramètres DNS de Route 53 non pris en compte",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL et basculement",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
