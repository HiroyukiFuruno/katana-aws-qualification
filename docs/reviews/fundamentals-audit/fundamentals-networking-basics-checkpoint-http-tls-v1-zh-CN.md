## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 12ac56507e66fb745763ed45e9c295268a264ef43c28044f6b4acf70152ae855
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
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
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS 处理通信通道，HTTP 处理应用程序语义",
  "prompt": "用户打开商品网站的 /products/42。TLS 连接已建立，但网站的 Web 服务器返回了 HTTP 404。请选择运维人员首先应调查的一处。",
  "choices": [
    {
      "id": "A",
      "text": "与 /products/42 对应的路由，以及目标商品页面是否存在。",
      "explanation": "HTTP 404 是服务器响应 HTTP 请求的结果。应检查请求路径的映射和目标商品页面。"
    },
    {
      "id": "B",
      "text": "TLS 证书的有效期和颁发机构。",
      "explanation": "TLS 已经建立，因此这不是本次 HTTP 404 应首先调查的原因。"
    },
    {
      "id": "C",
      "text": "浏览器是否未能进行 DNS 名称解析。",
      "explanation": "这次请求已到达返回 HTTP 响应的服务器，不应把名称解析失败作为首要假设。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager 用户指南",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
