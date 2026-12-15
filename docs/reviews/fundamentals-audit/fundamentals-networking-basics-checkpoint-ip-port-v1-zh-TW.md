## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: dc91dae55feb5de7df515d715a5ccc24b76f29724b4b11d813942d71c5895ce2
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "IP 是目的地，連接埠是服務入口",
  "prompt": "維運人員從同一台終端機連線到一個 EC2 執行個體。SSH 連線成功，但 HTTPS 在連線 TCP 443 號連接埠時逾時，尚未進入 TLS 處理。請選出首先要檢查的項目組合。",
  "choices": [
    {
      "id": "A",
      "text": "TCP 443 號連接埠的輸入許可，以及 Web 伺服器是否正在該連接埠監聽。",
      "explanation": "SSH 和 HTTPS 使用不同的連接埠。SSH 成功不能確認 TCP 443 號連接埠已獲許可，也不能確認 Web 伺服器正在監聽。"
    },
    {
      "id": "B",
      "text": "HTTPS 憑證的有效期限和簽發機構。",
      "explanation": "TCP 連線尚未建立，因此尚未進入會提供憑證的 TLS 處理。"
    },
    {
      "id": "C",
      "text": "HTTPS 回應碼和重新導向目標。",
      "explanation": "在收到 HTTP 回應之前，連線已在 TCP 階段停止。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
