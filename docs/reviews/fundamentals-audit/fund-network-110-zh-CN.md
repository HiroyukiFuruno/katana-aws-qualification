## fund-network-110
- locale: zh-CN
- revision: 2
- correct: B,D
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: b0d67be2a005ebe1309f4735546c26d2a4dd7567092066c2d3f1828235f4748d
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
- support: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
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
      "text": "记录查询的名称、正在使用的解析器以及返回的错误。",
      "explanation": "这有助于具体确定 DNS 阶段的故障。"
    },
    {
      "id": "B",
      "text": "判断重新签发 TLS 证书一定能修复 DNS 故障。",
      "explanation": "正确。TLS 证书不会直接修复 DNS 解析的原因。"
    },
    {
      "id": "C",
      "text": "修正 DNS 配置后，再次验证相同的名称解析。",
      "explanation": "这会在同一阶段确认修正结果。"
    },
    {
      "id": "D",
      "text": "判断先修复 HTTP 404 也会使名称解析成功。",
      "explanation": "正确。在到达 HTTP 之前，流程就会在 DNS 阶段停止。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "运维人员确认，订单网站的名称无法通过 DNS 解析，浏览器也没有获取到目标 IP 地址。请选择此时不正确的两项处理方式。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "不要混淆各层",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
