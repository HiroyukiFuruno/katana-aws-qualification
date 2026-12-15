## fundamentals.observability.checkpoint.golden-signals.v1
- locale: en
- revision: 3
- correct: D,A
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 96df0a1d460339d2a0a5c80d57e0d8815df68eadda3635b5ab34650bfd06488b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Observe response time, errors, load, and capacity",
  "prompt": "Users of the Orders API are waiting longer, and server processing queues are also growing. Choose two aspects the operator should examine when investigating response time and spare processing capacity.",
  "choices": [
    {
      "id": "A",
      "text": "Saturation",
      "explanation": "A growing queue may indicate that processing capacity is nearing its limit."
    },
    {
      "id": "B",
      "text": "Traffic volume",
      "explanation": "This shows the request volume, but how much spare processing capacity remains must be investigated separately."
    },
    {
      "id": "C",
      "text": "Error rate",
      "explanation": "The proportion of failed processing and the time until a response are separate metrics."
    },
    {
      "id": "D",
      "text": "Response time",
      "explanation": "This measures how long users waited for a response."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: Definitions of statistics",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "A growing queue may indicate that processing capacity is nearing its limit. The time users waited for a response can be measured.",
    "concept": "Measure the impact on users with response time and errors."
  }
}
```
