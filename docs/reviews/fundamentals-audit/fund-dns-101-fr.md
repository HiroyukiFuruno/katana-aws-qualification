## fund-dns-101
- locale: fr
- revision: 2
- correct: A,B
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 40b3a20a3a037a93f7e7c0573e5b4aa53c7a4e9e222e3351097e0a036c37c3ec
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
- condition-change: 条件変更: record typeを変えてもA/AAAA/CNAME等の値・用途を公式定義に沿って選ぶ。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Un enregistrement A pour une adresse IPv4",
      "explanation": "Un enregistrement A associe une adresse à IPv4."
    },
    {
      "id": "B",
      "text": "Un enregistrement AAAA pour une adresse IPv6",
      "explanation": "Un enregistrement AAAA associe une adresse à IPv6."
    },
    {
      "id": "C",
      "text": "Uniquement un enregistrement MX pour la destination de distribution des e-mails",
      "explanation": "MX concerne la destination de distribution des e-mails, et non une adresse Web."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "Rendez web.example.com accessible via IPv4 et IPv6. Sélectionnez les deux combinaisons d’enregistrements nécessaires.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Types d’enregistrements DNS pris en charge par Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "A et AAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
