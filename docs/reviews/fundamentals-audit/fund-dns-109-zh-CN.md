## fund-dns-109
- locale: zh-CN
- revision: 2
- correct: B,C
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 67ca04ad58e534e2f8dd4b200cd614a4892fc32be3316705bd3b82b3f4db0377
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "因为 DNS 正常，所以将 TLS 也视为正常",
      "explanation": "DNS 响应与证书验证是两回事。"
    },
    {
      "id": "B",
      "text": "检查运行状况检查的请求内容和监控条件",
      "explanation": "确定运行状况检查正在检查什么。"
    },
    {
      "id": "C",
      "text": "分别检查运行状况检查条件以及证书名称、有效期和 TLS 设置",
      "explanation": "这样可以区分监控与 TLS 各自的职责。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "即使 Route 53 运行状况检查正常，用户仍会收到 TLS 错误。请选择两项需要检查的内容。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 运行状况检查和路由",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "运行状况检查范围",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
