## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 97a41e16837477fb52c3a834e324a1a3f782b5f7cc694ba55930404c5e925faa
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS 處理通訊通道，HTTP 處理應用程式語意",
  "prompt": "使用者開啟商品網站的 /products/42。TLS 連線已建立，但網站的 Web 伺服器傳回 HTTP 404。請選出維運人員首先應調查的一處。",
  "choices": [
    {
      "id": "A",
      "text": "與 /products/42 對應的路由，以及目標商品頁面是否存在。",
      "explanation": "HTTP 404 是伺服器回應 HTTP 要求的結果。應檢查要求路徑的對應和目標商品頁面。"
    },
    {
      "id": "B",
      "text": "TLS 憑證的有效期限和簽發機構。",
      "explanation": "TLS 已經建立，因此這不是本次 HTTP 404 應首先調查的原因。"
    },
    {
      "id": "C",
      "text": "瀏覽器是否未能進行 DNS 名稱解析。",
      "explanation": "這次要求已到達傳回 HTTP 回應的伺服器，不應把名稱解析失敗作為首要假設。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager 使用者指南",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
