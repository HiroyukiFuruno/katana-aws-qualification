## fund-dns-108
- locale: en
- revision: 2
- correct: B
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 85cd34267c13c41657c1f1f763f132f9031c15601173871767ed2009f3037f55
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Review the CloudFront origin settings to verify that the destination hostname, protocol, and port are correct.",
      "explanation": "Because the request reached CloudFront from the viewer, investigate the connection conditions from CloudFront to the origin."
    },
    {
      "id": "B",
      "text": "Recreate the DNS record used by viewers and do not investigate communication from CloudFront to the origin.",
      "explanation": "The name used by viewers has already resolved successfully. To investigate the cause of the 502, check the responses from CloudFront and the origin."
    },
    {
      "id": "C",
      "text": "Record the time of occurrence and the request identifier, then compare the CloudFront response with the origin-side records.",
      "explanation": "Following the record for the relevant request helps narrow down whether it reached the destination and which side returned the response."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "A web operations staff member confirmed that the hostname of an order site resolves to CloudFront as expected. The browser receives HTTP 502 from CloudFront. Choose one incorrect investigation approach at this stage.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS and HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
