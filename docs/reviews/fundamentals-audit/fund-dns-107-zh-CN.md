## fund-dns-107
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: aa2839ab5f8eb86a30f191460a8739103a057a8dcc5232825594a893bf33858f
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "权威 DNS 服务器只能响应 300 个查询。",
      "explanation": "TTL 以秒为单位表示缓存时长。它不会限制 DNS 查询的数量。"
    },
    {
      "id": "B",
      "text": "递归 DNS 解析器通常可以将响应缓存最多 300 秒。",
      "explanation": "缓存的响应过期后，解析器会在需要回答新查询时再次获取记录。"
    },
    {
      "id": "C",
      "text": "TTL 与 Web 服务器的 HTTP 响应时间无关。",
      "explanation": "TTL 指定 DNS 响应可以缓存多长时间。它不表示 Web 服务器响应 HTTP 请求的速度。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "网站运营人员将网站 A 记录的 TTL 设置为 300。访客使用的递归 DNS 解析器获取了该记录。关于 TTL 的说法中，哪一项是错误的？",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 DNS 最佳实践",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL 的含义",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
