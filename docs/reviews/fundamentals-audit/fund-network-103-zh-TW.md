## fund-network-103
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: a5e68a3f6329631c4a0b1e92cc03c9fb53d642560fc00895d8610c04a197b2ab
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: RFC 768本文でUDPが配送・重複保護・順序を保証しないこと、RFC 9293本文でTCPの信頼性・順序付きbyte streamを確認。AWS security group資料は通信許可の直接事実を支持し、ライブ音声/ファイル配布への適用は推論として分離した。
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
      "text": "對於即時顯示和檔案散佈，應分別決定可以容忍多少資料遺失和重新傳送等待時間。",
      "explanation": "延遲和資料完整性的優先順序會因用途而異。"
    },
    {
      "id": "B",
      "text": "套用 TLS 後，資料遺失和順序會自動解決，因此不必另外考慮通信方式。",
      "explanation": "加密和傳遞特性是不同的部分。不能只根據是否使用 TLS 來判斷傳遞方式是否適合該用途。"
    },
    {
      "id": "C",
      "text": "對於檔案散佈，應選擇能確認接收內容與原始資料一致的方式。",
      "explanation": "如果不允許資料遺失，就要驗證接收結果的完整性。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "一名開發人員正在調查是否能為即時顯示和檔案散佈採用相同的通信方式。資料遺失的影響，以及可以等待重新傳送的時間，會因用途而異。請選出一項關於選擇通信方式的錯誤敘述。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全群組規則",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "通信方式的選擇",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
