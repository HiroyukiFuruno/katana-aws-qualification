## fund-network-108
- locale: zh-CN
- revision: 2
- correct: B,D
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 12bec4f6ba3c1f6ee64bc7f2b6bfe22d436fb8553294fd60c8fa2619b01849a3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "检查目标端口是否正在监听，以及该端口是否已获准访问",
      "explanation": "拒绝是检查服务监听状态或可达条件的线索。"
    },
    {
      "id": "B",
      "text": "认定重新部署 HTTP 应用一定能解决问题",
      "explanation": "正确。仅凭 TCP 阶段的证据，无法认定原因是 HTTP 应用。"
    },
    {
      "id": "C",
      "text": "记录已连接的 IP、端口和来源",
      "explanation": "这是在相同条件下再次观测所必需的。"
    },
    {
      "id": "D",
      "text": "未确认所需范围，就向所有来源开放所有端口",
      "explanation": "正确。放弃最小权限也无法确定原因。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "运维人员确认订单 API 的名称解析为预期的 IP，但到 443 端口的 TCP 连接被拒绝。没有 HTTP 响应。请选择两项错误的后续调查方针。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "调查 TCP 拒绝",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
