## fund-dns-107
- locale: en
- revision: 3
- correct: A
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 068c333f76d06d4ce314e6421aff493447f79dab2a8f50d1a591de2efa509c4e
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "The authoritative DNS server is limited to answering 300 queries.",
      "explanation": "TTL gives the cache lifetime in seconds. It does not limit the number of DNS queries."
    },
    {
      "id": "B",
      "text": "The recursive DNS resolver can normally cache the response for up to 300 seconds.",
      "explanation": "After the cached response expires, the resolver retrieves the record again when needed to answer a new query."
    },
    {
      "id": "C",
      "text": "The TTL is independent of the web server’s HTTP response time.",
      "explanation": "TTL specifies how long a DNS response can be cached. It does not measure how quickly a web server responds to HTTP requests."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "A site operator sets the TTL of the site’s A record to 300. A recursive DNS resolver used by visitors retrieves that record. Which statement about the TTL is incorrect?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 DNS best practices",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Meaning of TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
