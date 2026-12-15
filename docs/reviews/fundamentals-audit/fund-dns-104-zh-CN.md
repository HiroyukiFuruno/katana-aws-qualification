## fund-dns-104
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 9b487b51cc4fccb26cd415676a1275a55459bc853a3c17685707d97b36dfd351
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "将 TTL 设置为 0 并颁发证书",
      "explanation": "TTL 无法修复证书名称不匹配问题。"
    },
    {
      "id": "B",
      "text": "检查目标证书的名称和有效期，以及 CloudFront 侧的设置",
      "explanation": "这样可以分别调查 DNS 和 TLS 的职责。"
    },
    {
      "id": "C",
      "text": "将 A 记录更改为 MX 记录",
      "explanation": "邮件记录无法解决证书问题。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "Web 管理员确认网站名称已解析到预期的 CloudFront 分配，但浏览器显示 HTTPS 证书错误。请选择一个下一步要检查的设置。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 支持的 DNS 记录类型",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "记录与 TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
