## fund-observe-106
- locale: zh-TW
- revision: 2
- correct: B,E
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: ca1dd7cd80c701e0fe638c597d864797b558046e0edd6c05df1ef9db5229a52e
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "以平均回應時間沒有變化為依據，判斷不存在緩慢的請求",
      "explanation": "僅憑平均值可能無法發現部分請求的大幅延遲。"
    },
    {
      "id": "B",
      "text": "針對相同的 API 操作，比較長度相同的彙總期間的 p95 回應時間",
      "explanation": "統一比較條件後，就可以追蹤較慢請求的變化。"
    },
    {
      "id": "C",
      "text": "根據 CPU 使用率估算回應時間，而不測量實際回應時間",
      "explanation": "僅憑內部資源使用率無法確定使用者等待的時間。"
    },
    {
      "id": "D",
      "text": "直接比較操作或彙總期間不同的 p95 值",
      "explanation": "比較條件的差異可能會被誤認為是數值的差異。"
    },
    {
      "id": "E",
      "text": "同時檢查相同時段內的請求數和處理等待中的項目數",
      "explanation": "這有助於判斷負載或處理能力是否可能是原因。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "訂單 API 的平均回應時間與上週大致相同，但部分使用者反映速度很慢。請選擇兩種供負責人調查影響和原因的方法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch：統計資料定義",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "分析部分緩慢的請求",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
