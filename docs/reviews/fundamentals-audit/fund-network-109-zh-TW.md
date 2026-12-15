## fund-network-109
- locale: zh-TW
- revision: 4
- correct: A,C
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 00ff2bd4f44574a46732a3b8c2d10d0dd7ce022adcfb39bd1ab92e7da708b4dc
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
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
      "text": "使用與變更前相同的來源、名稱、連接埠和要求重新測試",
      "explanation": "正確。這可以保持比較條件一致，並驗證假設。"
    },
    {
      "id": "B",
      "text": "因為成功過一次，所以不留下觀測結果就結束",
      "explanation": "這無法區分偶然的成功與永久性的修正。"
    },
    {
      "id": "C",
      "text": "確認存取是否已限制在必要的來源與連接埠",
      "explanation": "正確。這可以確認修正沒有造成新的過度公開。"
    },
    {
      "id": "D",
      "text": "因為害怕失敗而永久允許所有連接埠",
      "explanation": "這會失去最小權限，並使故障原因變得不明確。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "操作人員修改了安全群組，使訂單網站的 EC2 能從內部監控來源透過連接埠 443 連線。請選取兩種確認變更效果與允許範圍的方法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "設定安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "驗證修正",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
