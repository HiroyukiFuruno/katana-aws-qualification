## fund-network-108
- locale: zh-TW
- revision: 2
- correct: B,D
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 9b55d7c797b810e8c8760c3f787d0e0574279b16e1c5738e5ae75d0347dca0fe
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "檢查目的地連接埠是否正在接聽，以及該連接埠是否已獲准存取",
      "explanation": "拒絕是檢查服務接聽狀態或可達性條件的線索。"
    },
    {
      "id": "B",
      "text": "認定重新部署 HTTP 應用程式一定能解決問題",
      "explanation": "正確。僅憑 TCP 階段的證據，無法認定原因是 HTTP 應用程式。"
    },
    {
      "id": "C",
      "text": "記錄已連線的 IP、連接埠和來源",
      "explanation": "這是以相同條件再次觀測所必要的。"
    },
    {
      "id": "D",
      "text": "未確認必要範圍，就對所有來源公開所有連接埠",
      "explanation": "正確。放棄最小權限也無法找出原因。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "操作人員確認訂單 API 的名稱解析為預期的 IP，但連往連接埠 443 的 TCP 連線遭到拒絕。沒有 HTTP 回應。請選取兩項錯誤的後續調查方針。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "調查 TCP 拒絕",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
