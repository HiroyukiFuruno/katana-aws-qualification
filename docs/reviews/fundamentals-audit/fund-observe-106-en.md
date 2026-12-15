## fund-observe-106
- locale: en
- revision: 2
- correct: B,E
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 941000350eb9b3768b18e889ee5d7c387475b387a544618f04325592e1a97b4f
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Conclude that there are no slow requests because the average response time has not changed",
      "explanation": "Some substantial delays may not be visible from the average alone."
    },
    {
      "id": "B",
      "text": "Compare the p95 response times over aggregation periods of the same length for the same API operation",
      "explanation": "Using the same comparison conditions makes it possible to track changes in the slower requests."
    },
    {
      "id": "C",
      "text": "Estimate the response time from CPU utilization and do not measure the actual response time",
      "explanation": "Internal resource utilization alone cannot identify how long users waited."
    },
    {
      "id": "D",
      "text": "Directly compare p95 values for different operations or aggregation periods",
      "explanation": "Differences in comparison conditions may appear to be differences in the values."
    },
    {
      "id": "E",
      "text": "Also check the number of requests and the number of items waiting for processing during the same time period",
      "explanation": "This helps determine whether load or processing capacity could be a cause."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "The average response time for the order API is about the same as last week, but some users have reported that it is slow. Choose two ways for the person in charge to investigate the impact and cause.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: Definitions of Statistics",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Analyzing Some Slow Requests",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
