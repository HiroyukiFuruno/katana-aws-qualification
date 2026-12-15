## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: zh-CN
- revision: 2
- correct: D
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 706ef889876b7866acdb1b297125b2bd26ab33d328d63b3c4c22166badc48b1a
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "区分名称解析和连接后的故障",
  "prompt": "运营人员使用 dig 确认订单网站解析为预期的 IP 地址。浏览器在 HTTPS 连接中显示证书错误。请选择下一步排查方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "删除 DNS 记录",
      "explanation": "这会破坏名称解析。"
    },
    {
      "id": "B",
      "text": "缩短 TTL",
      "explanation": "这无法修复现有的证书错误。"
    },
    {
      "id": "C",
      "text": "停止 Route 53",
      "explanation": "这无法隔离 DNS 之外的问题。"
    },
    {
      "id": "D",
      "text": "检查目标提供的证书名称、有效期和 TLS 设置",
      "explanation": "这可以验证 DNS 成功后的 TLS 责任范围。"
    }
  ],
  "source": {
    "label": "Route 53 运行状况检查和路由",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "这可以验证 DNS 成功后的 TLS 责任范围。",
    "concept": "DNS 与 TLS"
  }
}
```
