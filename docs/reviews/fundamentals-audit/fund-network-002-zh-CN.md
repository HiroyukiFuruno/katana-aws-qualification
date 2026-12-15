## fund-network-002
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 9f1686b25e6e137ff7ffd6b014afa0fe666ad512112770ac4f897a796803c6ee
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "对 443 端口的允许规则，以及该端口上的服务监听",
      "explanation": "正确。IP 可达性与特定端口的允许规则和监听必须分别检查。"
    },
    {
      "id": "B",
      "text": "仅 S3 存储桶名称",
      "explanation": "存储桶名称无法表示目标服务正在某个端口上监听。"
    },
    {
      "id": "C",
      "text": "仅 KMS 密钥轮换",
      "explanation": "KMS 密钥管理不是检查此 TCP 服务入口的内容。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "一名运维管理员正在调查：同一个 EC2 提供的 SSH 可以连接，但 443 端口上的 HTTPS 无法连接。在确认地址可达后，请选择接下来要调查的一项内容。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "检查服务入口",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
