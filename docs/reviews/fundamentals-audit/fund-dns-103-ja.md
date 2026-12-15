## fund-dns-103
- locale: ja
- revision: 3
- correct: A
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: d2c31da20746eec5e6652b73545958b4ddb23db93785231acd741070cf94dd37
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CNAMEレコード",
      "explanation": "CNAMEは別のDNS名を指します。"
    },
    {
      "id": "B",
      "text": "AAAAレコード",
      "explanation": "AAAAはIPv6アドレスを指します。"
    },
    {
      "id": "C",
      "text": "CAAレコード",
      "explanation": "CAAは証明書発行者の制御に使います。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-103",
  "objectiveId": "records",
  "prompt": "DNS担当者は、サブドメイン api.example.com を、別の事業者が管理する api.vendor.example.net の別名にしたいと考えています。この用途に使うDNSレコードを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 supported DNS record types",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "レコード種別",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
