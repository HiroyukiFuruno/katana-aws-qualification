## fund-network-002
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 694dcad4638b8f48525da5748a7e66f29b33ec2aeeaeaf9fb99c40bb6db0071a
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
      "text": "對 443 連接埠的允許規則，以及該連接埠上的服務監聽",
      "explanation": "正確。IP 可達性以及特定連接埠的允許規則與監聽必須分別檢查。"
    },
    {
      "id": "B",
      "text": "只有 S3 儲存貯體名稱",
      "explanation": "儲存貯體名稱無法表示目標服務正在某個連接埠上監聽。"
    },
    {
      "id": "C",
      "text": "只有 KMS 金鑰輪換",
      "explanation": "KMS 金鑰管理不是檢查此 TCP 服務入口的內容。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "一名操作管理員正在調查：同一個 EC2 提供的 SSH 可以連線，但 443 連接埠上的 HTTPS 無法連線。在確認位址可達之後，請選擇接下來要調查的一項內容。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "檢查服務入口",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
