## fundamentals.observability.checkpoint.objectives.v1
- locale: en
- revision: 3
- correct: A,B
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: bf5b33e8dd4931231be2a3ee516346eda4d722b7aa272e5fcf6b9717b8294d15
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Define quality metrics and objectives",
  "prompt": "The operations team for the order API uses CloudWatch to determine success or failure for each request and sets an SLO targeting a success rate of at least 99.9%. Select two items needed to determine the success rate and whether the objective has been met.",
  "choices": [
    {
      "id": "A",
      "text": "The operations included in the aggregation and which responses count as successful",
      "explanation": "When the scope and success criteria are defined, other team members can calculate the success rate in the same way."
    },
    {
      "id": "B",
      "text": "The target value of 99.9% and the aggregation period for counting the in-scope requests.",
      "explanation": "For a request-level SLO, verify which period's requests to aggregate and which target value the resulting percentage must meet."
    },
    {
      "id": "C",
      "text": "Only the name of the SLO to display",
      "explanation": "Choosing a name does not define how quality is measured or the conditions for achieving the objective."
    },
    {
      "id": "D",
      "text": "Only the alert notification destination",
      "explanation": "The notification destination is not a condition needed to calculate achievement."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: Service level objectives (SLOs)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "When the scope and success criteria are defined, other team members can calculate the success rate in the same way. Evaluating the objective requires both the percentage and the period over which the in-scope requests are aggregated.",
    "concept": "An SLI is the value being measured, while an SLO is the objective to achieve for that value."
  }
}
```
