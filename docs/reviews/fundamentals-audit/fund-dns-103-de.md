## fund-dns-103
- locale: de
- revision: 3
- correct: A
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 193a60c7236bc68ab17527a9f2cc09ff8bdf56adaa543b7ac10fd91f09c19a6b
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CNAME-Record",
      "explanation": "CNAME verweist auf einen anderen DNS-Namen."
    },
    {
      "id": "B",
      "text": "AAAA-Record",
      "explanation": "AAAA verweist auf eine IPv6-Adresse."
    },
    {
      "id": "C",
      "text": "CAA-Record",
      "explanation": "CAA wird zur Steuerung der Zertifikatsaussteller verwendet."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-103",
  "objectiveId": "records",
  "prompt": "Ein DNS-Administrator möchte die Subdomain api.example.com als Alias für api.vendor.example.net einrichten, das von einem anderen Anbieter verwaltet wird. Wählen Sie einen DNS-Record für diesen Zweck aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Von Route 53 unterstützte DNS-Recordtypen",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Recordtypen",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
