## fundamentals.observability.checkpoint.improvement.v1
- locale: en
- revision: 2
- correct: C
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: b6231b78f157e47c579f8ea2ae2ec4bb999af1b7be8d4b923bad7795d7b066b9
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Formulate hypotheses about causes and measure the effectiveness of countermeasures",
  "prompt": "After an operations engineer deploys the order API to production, the response time increases. Select the most appropriate method for determining whether this deployment caused the issue.",
  "choices": [
    {
      "id": "A",
      "text": "Confirm the cause as soon as the response becomes slower immediately after the deployment",
      "explanation": "The request volume or the state of dependencies may also have changed during the same period."
    },
    {
      "id": "B",
      "text": "Remove the latency metric and restore the monitoring dashboard to normal",
      "explanation": "Changing the display does not shorten the user's wait time."
    },
    {
      "id": "C",
      "text": "Compare before and after the change under the same load and aggregation conditions, and also check the logs and traces",
      "explanation": "Keeping the comparison conditions consistent helps isolate the impact of the change from other factors."
    },
    {
      "id": "D",
      "text": "Change the response-time objective based on a single metric",
      "explanation": "Changing the objective before investigating how long the condition will persist does not reveal the cause."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Keeping the comparison conditions consistent helps isolate the impact of the change from other factors.",
    "concept": "Test hypotheses within a narrowly defined scope."
  }
}
```
