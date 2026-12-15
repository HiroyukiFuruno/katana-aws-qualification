## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: en
- revision: 2
- correct: D
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 23013cb60e1d0d011d0aa69225a224f8c75b8c5f1a0cbf1c718582cafddbe8ef
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Troubleshoot name resolution and post-connection failures",
  "prompt": "An operations engineer confirmed with dig that the order site resolves to the expected IP address. The browser displays a certificate error over the HTTPS connection. Choose one next troubleshooting step.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Delete the DNS record",
      "explanation": "This breaks name resolution."
    },
    {
      "id": "B",
      "text": "Shorten the TTL",
      "explanation": "This does not fix the existing certificate error."
    },
    {
      "id": "C",
      "text": "Stop Route 53",
      "explanation": "This does not isolate a problem outside DNS."
    },
    {
      "id": "D",
      "text": "Check the name, validity period, and TLS settings of the certificate presented by the destination",
      "explanation": "This verifies the TLS responsibility after DNS succeeds."
    }
  ],
  "source": {
    "label": "Route 53 health checks and routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "This verifies the TLS responsibility after DNS succeeds.",
    "concept": "DNS and TLS"
  }
}
```
