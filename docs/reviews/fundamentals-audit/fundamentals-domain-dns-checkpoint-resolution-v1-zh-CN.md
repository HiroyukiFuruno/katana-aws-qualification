## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 6a2db176b0e0b5f9675523bd0ed6a961b4ef4448996e1e2b8732d9617696eaa0
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "DNS 返回与域名对应的记录之前",
  "prompt": "网络管理员正在调查 VPC 内的 EC2 无法解析 internal.example.com 的原因。请选择一项首先要检查的信息。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "检查发起查询的 VPC 与私有托管区域的关联，以及记录名称",
      "explanation": "可以确认 Resolver 的查询范围和目标名称。"
    },
    {
      "id": "B",
      "text": "重新签发证书",
      "explanation": "这与 DNS 解析之前的问题没有直接关系。"
    },
    {
      "id": "C",
      "text": "将 TTL 设置为 0",
      "explanation": "这无法修复关联缺失或记录缺失。"
    },
    {
      "id": "D",
      "text": "无条件地将相同记录添加到公有区域",
      "explanation": "这会改变私有名称的设计边界。"
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "可以确认 Resolver 的查询范围和目标名称。",
    "concept": "私有 DNS 解析"
  }
}
```
