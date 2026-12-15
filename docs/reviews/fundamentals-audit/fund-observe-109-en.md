## fund-observe-109
- locale: en
- revision: 3
- correct: A,D
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 194f36f16a4d8a33e3cafa7e0aa3e9ba4456747091e1d50f3bc7109e3548f2a2
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Define which outcomes of the order-confirmation operation count as successful, along with the success-rate target and evaluation period.",
      "explanation": "This clarifies what counts in the denominator and numerator and which period is compared with the target."
    },
    {
      "id": "B",
      "text": "Treat calendar-month results and the most recent 28-day results as results for the same period.",
      "explanation": "Their start and end dates differ, so they may include different requests."
    },
    {
      "id": "C",
      "text": "Configure only a notification to the operator and do not define a follow-up procedure.",
      "explanation": "Even after receiving a notification, the operator cannot tell what to check first."
    },
    {
      "id": "D",
      "text": "Define a procedure to distinguish whether no orders occurred or measurement stopped when data does not arrive, so it can be used after a notification.",
      "explanation": "Missing data alone does not establish that the success-rate target was met. Distinguishing no orders from a measurement failure helps the on-call operator decide what to do next."
    },
    {
      "id": "E",
      "text": "Do not count the total number of target requests; judge whether the target was met using only the number of successful requests.",
      "explanation": "The success rate cannot be calculated from successful requests alone."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "An operator of an order API evaluates whether the percentage of successful order-confirmation requests meets its target using a request-based SLO in Amazon CloudWatch Application Signals. The operator also wants to respond if measurement data stops arriving. Choose two actions for operating the SLO and alerts.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch service level objectives",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Design an SLO and alerts for an order API",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
