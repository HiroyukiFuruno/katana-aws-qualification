## fund-observe-110
- locale: zh-TW
- revision: 2
- correct: B,E
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 9a42782155eb8eddf9add5217b459d39e5c8202ab9248e4f437c350875ebffa9
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "記錄發生時間、目標操作、對使用者的影響，以及緊接在前的變更。",
      "explanation": "之後可以在相同條件下檢查日誌和指標。"
    },
    {
      "id": "B",
      "text": "一項指標同時發生變化時，就確定它是原因。",
      "explanation": "僅憑同時發生變化，無法了解因果關係。"
    },
    {
      "id": "C",
      "text": "根據觀測資料和系統組態提出可能的原因。",
      "explanation": "這能將可能的原因與接下來要檢查的資料建立關聯。"
    },
    {
      "id": "D",
      "text": "思考每個候選原因成立時會記錄什麼，再與日誌和追蹤記錄進行比對。",
      "explanation": "可以使用證據比較候選原因。"
    },
    {
      "id": "E",
      "text": "排除不符合初步判斷的結果，不重新檢視候選原因。",
      "explanation": "不符合判斷的結果也能作為修正假設的依據。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "訂單 API 間歇性發生逾時。負責人調查故障原因時，請選擇兩項錯誤的處理方式。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray：追蹤記錄",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "驗證故障假設",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
