## fund-dns-104
- locale: en
- revision: 3
- correct: B
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 0b5bf3c8045eae8c363f17937b4e3c9fa300c1eb2c98fed6630adaab85780984
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Set the TTL to 0 and issue the certificate",
      "explanation": "TTL does not fix a certificate name mismatch."
    },
    {
      "id": "B",
      "text": "Check the name and expiration date of the certificate at the destination, along with the CloudFront-side settings",
      "explanation": "This lets you investigate DNS and TLS responsibilities separately."
    },
    {
      "id": "C",
      "text": "Change the A record to an MX record",
      "explanation": "A mail record does not resolve a certificate problem."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "A web administrator confirmed that the website name resolves to the intended CloudFront distribution, but the browser displays an HTTPS certificate error. Select one setting to check next.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 supported DNS record types",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Records and TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
