## fund-dns-102
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: 7a4f6c31c2658d612992d743ec07200b1d410417560c6d99ebdeb94a9991162f
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "在托管区域顶点创建一个指向 CloudFront 域名的 CNAME 记录。",
      "explanation": "无法在托管区域顶点创建普通 CNAME 记录。指向 CloudFront 时应使用别名。"
    },
    {
      "id": "B",
      "text": "针对 IPv4，创建一个指向 CloudFront 分配的别名 A 记录。",
      "explanation": "Route 53 别名 A 记录可以将托管区域顶点指向 CloudFront。"
    },
    {
      "id": "C",
      "text": "针对 IPv6，创建一个指向 CloudFront 分配的别名 AAAA 记录。",
      "explanation": "如果还提供 IPv6，则应与 A 记录分开配置别名 AAAA 记录。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "DNS 管理员将托管区域的顶点 example.com 指向启用 IPv6 的 CloudFront 分配。分配上的备用域名和证书已配置完成。请选择一个错误的 Route 53 配置。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "选择别名记录和非别名记录",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "别名和 CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
