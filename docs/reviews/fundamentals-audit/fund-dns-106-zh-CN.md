## fund-dns-106
- locale: zh-CN
- revision: 3
- correct: B,C
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 0b00d33ca01ee24c5cbacc46ce98cdd2beed0ba79ecd4a275aaeb38d44cdc34f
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "仅在切换后立即缩短 TTL。",
      "explanation": "使用旧 TTL 的缓存仍会保留。"
    },
    {
      "id": "B",
      "text": "切换后继续运行旧目标地址，直到旧目标地址的 DNS 响应达到缓存有效期。",
      "explanation": "这样可以让使用旧响应的用户继续保持连接。"
    },
    {
      "id": "C",
      "text": "在切换前确认当前 TTL，将其缩短，并等待按之前较长 TTL 保存的缓存过期。",
      "explanation": "即使提前缩短 TTL，也不会立即改变按旧 TTL 保存的缓存的过期时间。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "电商网站的运营团队将在第二天更改 Route 53 DNS 记录，切换到新的目标地址。他们还希望让缓存了旧目标地址 DNS 响应的用户保持连接。请选择切换计划中正确的两项措施。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS 最佳实践",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "切换前的 TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
