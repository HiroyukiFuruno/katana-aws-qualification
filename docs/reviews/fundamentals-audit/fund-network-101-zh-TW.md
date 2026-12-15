## fund-network-101
- locale: zh-TW
- revision: 4
- correct: B
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 5fdb24a9c6d9c3594ec45f63a6c58476a8db756dcd6fcc70b54a7206bcfb7332
- source URLs: https://www.rfc-editor.org/rfc/rfc9293.html
- AWS URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display sources: https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "TCP 會先與對端建立連線，再交換位元組序列。",
      "explanation": "位元組序列會在已建立連線的兩端之間傳輸。"
    },
    {
      "id": "B",
      "text": "如果確認 TCP 傳送成功，就可以判斷訂單已完成登錄。",
      "explanation": "傳輸確認並不保證應用程式已成功登錄訂單。"
    },
    {
      "id": "C",
      "text": "TCP 會管理順序，並重新傳送遺失的資料。",
      "explanation": "它會將依序排列的位元組序列傳遞給接收端應用程式。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "訂單服務的開發人員使用 TCP，讓伺服器能依序接收用戶端傳送的位元組序列。關於 TCP 所保證的範圍，請選出一項錯誤的說法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "TCP 的特性",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
