## fund-dns-108
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: a92366af771320be4d2e9730cfb79b52509c62a260e46c2ed72f065e5d9ae4f1
- question SHA: f58b3a6301a907f755e5063e308d03f5586373f40a343721a2842f7fec6e8592
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "查看 CloudFront 的源站设置，确认目标主机名、协议和端口是否正确。",
      "explanation": "由于请求已从查看者到达 CloudFront，因此调查从 CloudFront 到源站的连接条件。"
    },
    {
      "id": "B",
      "text": "重新创建查看者使用的 DNS 记录，不调查从 CloudFront 到源站的通信。",
      "explanation": "查看者使用的名称已经成功解析。要调查 502 的原因，应检查 CloudFront 和源站端的响应。"
    },
    {
      "id": "C",
      "text": "记录发生时间和请求标识符，然后将 CloudFront 的响应与源站端的记录进行比对。",
      "explanation": "跟踪相关请求的记录，有助于确定请求是否到达目标，以及是哪一方返回了响应。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Web 运营人员确认订单网站的主机名已按预期解析到 CloudFront。浏览器从 CloudFront 收到 HTTP 502。请选择此阶段一种错误的调查方针。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 概念",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS 与 HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
