## fund-dns-101
- locale: en
- revision: 2
- correct: A,B
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 216db935a474f77fba1129f40fcf971ec2e13de9c4a6ccafacdf7748a6c08d31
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "An A record for an IPv4 address",
      "explanation": "An A record maps to IPv4."
    },
    {
      "id": "B",
      "text": "An AAAA record for an IPv6 address",
      "explanation": "An AAAA record maps to IPv6."
    },
    {
      "id": "C",
      "text": "Only an MX record for the mail delivery destination",
      "explanation": "MX is for a mail delivery destination, not a Web address."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "Make web.example.com reachable over both IPv4 and IPv6. Select two combinations of records that are required.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 supported DNS record types",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "A and AAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
