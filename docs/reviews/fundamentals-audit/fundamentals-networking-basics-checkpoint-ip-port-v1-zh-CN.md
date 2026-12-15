## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 2be7a739f906788af496c9842518bab7a602cd5101a30541bf0efee3ffe59324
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "IP 是目标，端口是服务入口",
  "prompt": "运维人员从同一台终端连接到一个 EC2 实例。SSH 连接成功，但 HTTPS 在连接 TCP 443 端口时超时，尚未进入 TLS 处理。请选择首先要检查的项目组合。",
  "choices": [
    {
      "id": "A",
      "text": "TCP 443 端口的入站许可，以及 Web 服务器是否正在该端口监听。",
      "explanation": "SSH 和 HTTPS 使用不同端口。SSH 成功并不能确认 TCP 443 端口已获许可，也不能确认 Web 服务器正在监听。"
    },
    {
      "id": "B",
      "text": "HTTPS 证书的有效期和颁发机构。",
      "explanation": "TCP 连接尚未建立，因此尚未进入会呈现证书的 TLS 处理。"
    },
    {
      "id": "C",
      "text": "HTTPS 响应代码和重定向目标。",
      "explanation": "在收到 HTTP 响应之前，连接已在 TCP 阶段停止。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
