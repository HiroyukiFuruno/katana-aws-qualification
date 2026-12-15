## fund-observe-112
- locale: en
- revision: 2
- correct: C,E
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: ec14f8236e24d359fcc22f2b148532c1ca2b709a443dd3c9fa17af2960100a69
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Check the request volume, the status of dependencies, and traces for the relevant operations to narrow down possible causes.",
      "explanation": "Comparing multiple data points helps validate possible causes."
    },
    {
      "id": "B",
      "text": "For the same API operation, compare the error rate and response time before and after the change under equivalent conditions.",
      "explanation": "This confirms whether the impact on users has improved."
    },
    {
      "id": "C",
      "text": "Treat CPU load as the sole cause simply because CPU utilization and 5xx errors increased during the same period.",
      "explanation": "Other factors, such as request volume, may have affected both."
    },
    {
      "id": "D",
      "text": "Test the mitigation in part of the environment and measure whether the change reduces the anomalies.",
      "explanation": "This makes it possible to investigate whether the mitigation worked while limiting the impact."
    },
    {
      "id": "E",
      "text": "Directly compare the SLO attainment rates before and after the change even when the aggregation periods or API operations differ.",
      "explanation": "When the periods or operations differ, the requests being evaluated also change, making it difficult to determine whether the difference resulted from the mitigation."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "The person responsible for the Orders API notices that both the number of HTTP 5xx errors and CPU utilization have increased. Choose two incorrect responses regarding investigating the cause and confirming the effectiveness of the mitigation.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Evaluating CPU load mitigation",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
