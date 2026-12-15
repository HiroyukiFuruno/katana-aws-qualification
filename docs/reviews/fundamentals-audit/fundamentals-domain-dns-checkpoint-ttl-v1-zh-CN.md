## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 0f636771b3a3dce2bad5225363c4be732621d8dc514426e1e95ffc50f8af2bbd
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL 是缓存可以保留响应的时间",
  "prompt": "DNS 管理员切换目标后，部分用户仍在连接旧 IP 地址。请选择一个原因，说明此时缩短 TTL 为什么不会使旧响应立即消失。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 拒绝了更改",
      "explanation": "这不一定表示更改被拒绝。"
    },
    {
      "id": "B",
      "text": "解析器按照旧 TTL 缓存现有响应",
      "explanation": "现有缓存会一直保留到旧 TTL 过期。"
    },
    {
      "id": "C",
      "text": "无法更改 A 记录",
      "explanation": "A 记录也可以更改。"
    },
    {
      "id": "D",
      "text": "TLS 证书固定了 DNS",
      "explanation": "TLS 与 DNS 缓存是两个不同的问题。"
    }
  ],
  "source": {
    "label": "Route 53 DNS 设置未生效",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "现有缓存会一直保留到旧 TTL 过期。",
    "concept": "更改 TTL 的影响"
  }
}
```
