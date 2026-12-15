## fund-network-105
- locale: zh-TW
- revision: 2
- correct: A,B
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 89eeb924c26d804b103faa93066c68956c2a4278d4deea7db954d553eb70a9d5
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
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
      "text": "憑證的 SAN（主體別名）中是否包含 orders.example。",
      "explanation": "正確。確認連線名稱與憑證名稱相符。"
    },
    {
      "id": "B",
      "text": "憑證的有效期間與信任鏈",
      "explanation": "正確。這些是 TLS 驗證的條件。"
    },
    {
      "id": "C",
      "text": "只有 HTTP 404 的本文",
      "explanation": "由於 TLS 尚未完成，HTTP 本文不是診斷依據。"
    },
    {
      "id": "D",
      "text": "只有應用程式的 JSON 回應格式",
      "explanation": "這不是 TLS 憑證驗證的前置檢查項目。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "一名營運人員回報，連線至訂單頁面的 orders.example 時，瀏覽器顯示憑證名稱不相符的錯誤。尚未取得 HTTP 回應。請選出驗證 TLS 憑證時要檢查的兩項內容。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager 使用者指南",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "憑證驗證",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
