## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: ee6cce8b5855fca6750f94f00e9d555dcda6d22cbbaecc851d46e8b3b8a4cc42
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "根據證據而不是變更來選擇下一階段",
  "prompt": "維運人員在瀏覽器中開啟 orders.example，瀏覽器提示伺服器提供的 TLS 憑證名稱與連線目標不相符。尚未取得 HTTP 回應。應核對哪些資訊？",
  "choices": [
    {
      "id": "A",
      "text": "瀏覽器要求的 orders.example 與所提供憑證的主體別名（SAN）。",
      "explanation": "確認實際提供的憑證是否涵蓋連線目標的主機名稱。"
    },
    {
      "id": "B",
      "text": "只核對憑證的有效期限和瀏覽器時間。",
      "explanation": "核對有效期限無法確定憑證是否包含連線目標名稱。"
    },
    {
      "id": "C",
      "text": "HTTP 404 回應本文和 Web 伺服器的頁面清單。",
      "explanation": "連線在 TLS 階段停止，因此尚未收到 HTTP 回應本文。"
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
