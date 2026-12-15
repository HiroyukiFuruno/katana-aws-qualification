## fund-dns-109
- locale: en
- revision: 2
- correct: B,C
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 77c70e854aa28003701a9fb595ba7a5b3e8245c7a81edadb8d47d263f98879d8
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Treat TLS as healthy because DNS is healthy",
      "explanation": "DNS responses and certificate validation are separate."
    },
    {
      "id": "B",
      "text": "Check the health check request content and monitoring conditions",
      "explanation": "Identify what the health check is checking."
    },
    {
      "id": "C",
      "text": "Check the health check conditions and the certificate name, expiration, and TLS settings separately",
      "explanation": "This separates the responsibilities of monitoring and TLS."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "Even though the Route 53 health check is healthy, users are receiving TLS errors. Select two things that should be checked.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 health checks and routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "Health Check Scope",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
