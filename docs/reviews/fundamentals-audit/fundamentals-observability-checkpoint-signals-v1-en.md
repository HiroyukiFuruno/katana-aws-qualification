## fundamentals.observability.checkpoint.signals.v1
- locale: en
- revision: 2
- correct: B
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 254966d4116aa9419e5cd63ed53253cd3e6bc99903b22d4dc9a348b7202c4661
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Find anomalies and trace a single request",
  "prompt": "An operations person for the Orders API investigates, for one slow request, whether the Inventory Service or the Payment Service took more time. Choose the most appropriate data to use.",
  "choices": [
    {
      "id": "A",
      "text": "The Orders API’s average response time over one hour",
      "explanation": "An aggregate value cannot show how much time each service took for one specific request."
    },
    {
      "id": "B",
      "text": "The target request’s trace and the time taken by each call",
      "explanation": "A trace records the time for each processing step along the path of one request."
    },
    {
      "id": "C",
      "text": "One log line from when the Orders API started",
      "explanation": "A startup record does not show the processing time for the target request."
    },
    {
      "id": "D",
      "text": "The name of the Orders API’s SLO",
      "explanation": "The SLO name alone cannot be used to inspect individual calls."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: Foundational observability",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "A trace records the time for each processing step along the path of one request.",
    "concept": "Use metrics to narrow the scope of an anomaly."
  }
}
```
