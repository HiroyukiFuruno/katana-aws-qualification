## fund-network-104
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: f233610c3e22c307d6613a0b1873f310d66cbcd7949266be4d7dc10eb75e4597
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TLS 連線已建立，傳回 HTTP 回應的一方表示找不到要求的資源。",
      "explanation": "正確。404 是 HTTP 回應，而不是 TLS 失敗。"
    },
    {
      "id": "B",
      "text": "因為出現 404，所以 TLS 憑證驗證失敗",
      "explanation": "要收到 HTTP 404，通常表示已通過 TLS 階段。"
    },
    {
      "id": "C",
      "text": "只要變更 DNS，就一定能解決 404",
      "explanation": "DNS 成功後，HTTP 路由或應用程式資源仍可能是原因。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-104",
  "objectiveId": "http-tls",
  "prompt": "一名開發人員正在瀏覽器中檢查連線，並在 TLS 交握完成後收到 HTTP 404。請選出一項可由此結果判斷的事項。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager 使用者指南",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "TLS 與 HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
