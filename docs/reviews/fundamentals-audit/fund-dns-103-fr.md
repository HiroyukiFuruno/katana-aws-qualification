## fund-dns-103
- locale: fr
- revision: 3
- correct: A
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 4bd223ddb1f5f306778b6ae14c177fbe62c2d3daf1a179c116a8176847a5c090
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing targetを変えてもrecord valueとpolicyの組み合わせを確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Enregistrement CNAME",
      "explanation": "CNAME pointe vers un autre nom DNS."
    },
    {
      "id": "B",
      "text": "Enregistrement AAAA",
      "explanation": "AAAA pointe vers une adresse IPv6."
    },
    {
      "id": "C",
      "text": "Enregistrement CAA",
      "explanation": "CAA sert à contrôler les autorités de certification."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-103",
  "objectiveId": "records",
  "prompt": "Un administrateur DNS souhaite que le sous-domaine api.example.com soit un alias de api.vendor.example.net, géré par un autre fournisseur. Sélectionnez un enregistrement DNS à utiliser à cette fin.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Types d’enregistrements DNS pris en charge par Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Types d’enregistrements",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
