## fund-network-107
- locale: zh-TW
- revision: 2
- correct: A,B
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 6b353537774e61214228921ce8745abfce9f13db9ef0129124e3ef77efa2dba3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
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
      "text": "查詢的名稱與 DNS 傳回的 IP",
      "explanation": "正確。這可以固定後續通訊的目的地。"
    },
    {
      "id": "B",
      "text": "在 TCP 連線、TLS 驗證與 HTTP 回應中，通訊到達了哪一步",
      "explanation": "正確。這可以縮小首次失敗的階段。"
    },
    {
      "id": "C",
      "text": "因原因不明而開放所有連接埠後的結果",
      "explanation": "開放所有連接埠會降低安全性，並使診斷證據變得模糊。"
    },
    {
      "id": "D",
      "text": "只記錄是否成功，不記錄名稱或連接埠",
      "explanation": "沒有重現條件，就無法比較變更後的結果。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "使用者無法開啟訂單網站 orders.example。操作人員尚未掌握問題發生在哪個通訊階段。請選取兩項可用於初步隔離的資訊。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "分階段診斷",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
