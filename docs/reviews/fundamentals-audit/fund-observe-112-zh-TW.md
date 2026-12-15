## fund-observe-112
- locale: zh-TW
- revision: 2
- correct: C,E
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 4898ae47bf9d941047cb09562e2c2e0d56ff90f5a5e97165cf836c7d5a86ed8f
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
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "檢查請求量、相依服務的狀態，以及相關操作的追蹤記錄，以縮小可能原因的範圍。",
      "explanation": "比較多項資料有助於驗證可能的原因。"
    },
    {
      "id": "B",
      "text": "針對相同的 API 操作，在條件一致的情況下比較變更前後的錯誤率和回應時間。",
      "explanation": "如此即可確認對使用者的影響是否有所改善。"
    },
    {
      "id": "C",
      "text": "僅因 CPU 使用率和 5xx 錯誤在同一時段增加，就將 CPU 負載視為唯一原因。",
      "explanation": "請求量等其他因素可能同時影響了兩者。"
    },
    {
      "id": "D",
      "text": "在部分環境中試用緩解措施，並測量該變更是否減少異常。",
      "explanation": "在限制影響的同時，可以調查緩解措施是否有效。"
    },
    {
      "id": "E",
      "text": "即使彙總期間或 API 操作不同，也直接比較變更前後的 SLO 達成率。",
      "explanation": "期間或操作不同時，所評估的請求也會改變，因此難以判斷差異是否由緩解措施的效果造成。"
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "訂單 API 的負責人注意到，HTTP 5xx 錯誤數和 CPU 使用率都上升了。請選出兩項關於調查原因及確認緩解措施效果的不當做法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray：追蹤",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "評估 CPU 負載的緩解措施",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
