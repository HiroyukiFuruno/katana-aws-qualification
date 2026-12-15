## fund-observe-111
- locale: zh-TW
- revision: 3
- correct: A,D
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 184fdfd32d28ba43b2a96b892c0bb5662e206f45be9e5d1ac0a34e6c5e594e04
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "僅因 CPU 使用率下降，就判斷使用者的等待時間也縮短了。",
      "explanation": "測量使用者等待的時間和錯誤率，以確認實際影響。"
    },
    {
      "id": "B",
      "text": "在變更前後比較回應時間和錯誤率，同時維持目標操作、彙總期間長度和負載一致。",
      "explanation": "維持比較條件一致，有助於調查變更的影響。"
    },
    {
      "id": "C",
      "text": "比較 RDS Proxy 的 DatabaseConnectionsBorrowLatency 在變更前後的值，調查 Proxy 取得資料庫連線所需的時間是否縮短。",
      "explanation": "此指標會以微秒表示 RDS Proxy 取得資料庫連線所需的時間。訂單 API 的回應時間需另外測量。"
    },
    {
      "id": "D",
      "text": "僅以連線等待和回應延遲同時發生為依據，一次變更所有環境的設定。",
      "explanation": "僅憑同時發生的變化無法確定原因。在部分環境中進行驗證可以限制影響。"
    },
    {
      "id": "E",
      "text": "記錄變更的條件、結果，以及目前仍不清楚的事項。",
      "explanation": "如此一來，之後可以確認判斷依據，也能在下一次調查中重現相同條件。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "訂單 API 會透過 Amazon RDS Proxy 連線至 Amazon RDS for PostgreSQL。訂單確認變慢，營運人員懷疑是 RDS Proxy 借出資料庫連線前的等待時間過長。如果只在部分環境中變更 RDS Proxy 的連線集區設定，請選出兩個不正確的效果驗證方法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS Proxy 指標",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "驗證資料庫連線集區",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
