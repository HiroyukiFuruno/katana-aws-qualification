## fund-observe-102
- locale: en
- revision: 2
- correct: B
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: fa1b7c98159b0fa1a1462393ee2a0b91df7a14e0f12b352582e81a366521c17e
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "The average CPU utilization of the API server",
      "explanation": "CPU utilization does not show the time spent by each destination for a specific request."
    },
    {
      "id": "B",
      "text": "The start time and processing time for each call recorded in the request trace",
      "explanation": "You can follow the target request and determine what was slow at each service."
    },
    {
      "id": "C",
      "text": "The response-time target set by the team",
      "explanation": "A target value is a quality standard, not a record of the actual call time."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "The order API is slow, and an operator investigates which dependent service call took time for one order. Select one appropriate type of data.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Basic observability",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Identifying slow calls",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
