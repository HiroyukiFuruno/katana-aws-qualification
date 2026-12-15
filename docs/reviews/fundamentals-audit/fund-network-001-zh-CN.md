## fund-network-001
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 18b7b47e9fc58fe5894036d25505033c4d55cf7ef10595e33f510b61eb0c080f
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
      "text": "同一 IP 地址上作为通信目标的服务入口",
      "explanation": "正确。端口和协议可以区分服务入口。"
    },
    {
      "id": "B",
      "text": "数据包到达的网络目的地",
      "explanation": "IP 地址用于识别目的地。"
    },
    {
      "id": "C",
      "text": "TLS 证书的有效期",
      "explanation": "证书有效期是 TLS 验证的对象。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "运维人员正在一台 EC2 实例上检查同一 IP 地址上的 SSH 和 HTTPS。仅凭 IP 地址无法区分它们，请选择一个可通过端口号区分的对象。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "IP 地址和端口",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
