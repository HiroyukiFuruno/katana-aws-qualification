## fund-dns-106
- locale: en
- revision: 3
- correct: B,C
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: e15c5718fb0862bf6095192a1acad07dbf066591973515588c660d28274bb93a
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
- condition-change: 条件変更: resolver構成を変えてもDNS best practiceの冗長性・監視・権限分離を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Shorten only the TTL immediately after the switch.",
      "explanation": "Caches using the old TTL will remain."
    },
    {
      "id": "B",
      "text": "Keep the old destination running after the switch until the DNS responses for the old destination reach the end of their cache lifetime.",
      "explanation": "This allows users using the old responses to remain connected."
    },
    {
      "id": "C",
      "text": "Before the switch, check the current TTL, shorten it, and wait until caches stored with the previously longer TTL expire.",
      "explanation": "Shortening the TTL in advance does not immediately change the expiration time of caches stored with the old TTL."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "The operations team for an e-commerce site will change the Route 53 DNS records the next day to switch to a new destination. They also want to keep users connected when their DNS responses for the old destination are cached. Choose two correct actions for the switch plan.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS best practices",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL Before the Switch",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
