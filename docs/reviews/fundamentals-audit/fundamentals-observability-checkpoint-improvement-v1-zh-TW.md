## fundamentals.observability.checkpoint.improvement.v1
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: d066ec7723d3dd5121fb34b30e65fd99fdacbc817554b6b39f63509fc77c7dc8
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "建立原因假設並衡量對策效果",
  "prompt": "營運人員將訂單 API 部署到生產環境後，回應時間變長了。請選出確認這次部署是否為原因的最適當方法。",
  "choices": [
    {
      "id": "A",
      "text": "部署後變慢時立即確定原因",
      "explanation": "同一時段內，請求量或相依項目的狀態也可能發生變化。"
    },
    {
      "id": "B",
      "text": "移除延遲指標，讓監控畫面恢復正常",
      "explanation": "即使顯示內容改變，也不會縮短使用者的等待時間。"
    },
    {
      "id": "C",
      "text": "在相同的負載與彙總條件下比較變更前後，並檢查日誌與追蹤記錄",
      "explanation": "保持比較條件一致，有助於將變更的影響與其他因素區分開來。"
    },
    {
      "id": "D",
      "text": "僅根據一次指標變更回應時間目標",
      "explanation": "在調查這種狀態會持續多久之前就變更目標，並不能找出原因。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray：追蹤",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "保持比較條件一致，有助於將變更的影響與其他因素區分開來。",
    "concept": "在限定範圍內驗證假設。"
  }
}
```
