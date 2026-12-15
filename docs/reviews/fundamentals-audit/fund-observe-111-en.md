## fund-observe-111
- locale: en
- revision: 3
- correct: A,D
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 4050e8215d49f5ab9de841e4f02d43fd8b2ca9003a891fa9c42e207bda262cf5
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Conclude that users’ wait times have also decreased solely because CPU utilization went down.",
      "explanation": "Measure how long users waited and the error rate to verify the actual impact."
    },
    {
      "id": "B",
      "text": "Compare response times and error rates before and after the change while keeping the target operation, aggregation-period length, and load the same.",
      "explanation": "Keeping the comparison conditions the same makes it easier to investigate the impact of the change."
    },
    {
      "id": "C",
      "text": "Compare DatabaseConnectionsBorrowLatency for RDS Proxy before and after the change to determine whether the time required for the proxy to obtain a database connection became shorter.",
      "explanation": "This metric shows, in microseconds, how long RDS Proxy took to obtain a database connection. Measure the order API response time separately."
    },
    {
      "id": "D",
      "text": "Change the settings in all environments at once based solely on the fact that connection waits and delayed responses occurred at the same time.",
      "explanation": "A simultaneous change alone cannot establish the cause. Testing in only some environments can limit the impact."
    },
    {
      "id": "E",
      "text": "Record the conditions of the change, the results, and what is still unknown.",
      "explanation": "This makes it possible to verify the basis for the decision later and reproduce the same conditions in subsequent investigations."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "The order API connects to Amazon RDS for PostgreSQL through Amazon RDS Proxy. Order confirmation has become slower, and the operations team suspects that the wait time before RDS Proxy lends out a database connection is the cause. If the RDS Proxy connection pool settings are changed in only some environments, select two methods that are incorrect for verifying the effect.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS Proxy metrics",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Validating the Database Connection Pool",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
