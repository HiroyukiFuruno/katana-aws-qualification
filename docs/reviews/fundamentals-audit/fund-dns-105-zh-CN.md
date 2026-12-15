## fund-dns-105
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 4a2917af14942571c76ff32e0433df6ed03b625b12231ab3de1ae2ec2e48ecd2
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "解析器可能按照旧 TTL 缓存了旧响应",
      "explanation": "现有缓存会一直保留到旧 TTL 过期。"
    },
    {
      "id": "B",
      "text": "DNS 更改一定会立即对所有用户生效",
      "explanation": "这忽略了解析器的缓存。"
    },
    {
      "id": "C",
      "text": "更改 TTL 会立即删除现有缓存",
      "explanation": "更改后的 TTL 不会清除现有缓存。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "DNS 管理员更改了 api.example.com 的目标 IP 地址。权威 DNS 返回新值，但部分用户仍连接到旧 IP 地址。请选择一个可能的原因。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS 设置未生效",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL 与切换",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
