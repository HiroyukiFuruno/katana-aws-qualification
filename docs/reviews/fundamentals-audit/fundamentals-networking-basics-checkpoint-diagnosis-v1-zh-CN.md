## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: ad6bf5901feb385419f6f9dc4c3b131c6b8906d15462c1be757a9c72a835aeb9
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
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
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "根据证据而不是更改来选择下一阶段",
  "prompt": "运维人员在浏览器中打开 orders.example，浏览器提示服务器提供的 TLS 证书名称与连接目标不匹配。尚未获得 HTTP 响应。应核对哪些信息？",
  "choices": [
    {
      "id": "A",
      "text": "浏览器请求的 orders.example 与所提供证书的主题备用名称（SAN）。",
      "explanation": "确认实际提供的证书是否涵盖连接目标的主机名。"
    },
    {
      "id": "B",
      "text": "仅核对证书的有效期和浏览器时间。",
      "explanation": "核对有效期无法确定证书是否包含连接目标名称。"
    },
    {
      "id": "C",
      "text": "HTTP 404 响应正文和 Web 服务器的页面列表。",
      "explanation": "连接在 TLS 阶段停止，因此尚未收到 HTTP 响应正文。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
