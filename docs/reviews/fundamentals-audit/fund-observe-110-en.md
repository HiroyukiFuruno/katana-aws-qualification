## fund-observe-110
- locale: en
- revision: 2
- correct: B,E
- asset SHA: b882ae1c1c575e78c9b1e0c8520e7ddad42774cb03b7252bac818163cd5adeb9
- question SHA: 999026cc9718a39045ae3b1df90202f15508bd13f2134441ec0110f8e1595990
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
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Record the occurrence time, target operation, impact on users, and changes made immediately beforehand.",
      "explanation": "You can later check logs and metrics under the same conditions."
    },
    {
      "id": "B",
      "text": "Conclude that a single metric is the cause as soon as it changes at the same time.",
      "explanation": "A simultaneous change alone does not show the relationship between cause and effect."
    },
    {
      "id": "C",
      "text": "Develop candidate causes from the observed data and system configuration.",
      "explanation": "This links possible causes with the data to check next."
    },
    {
      "id": "D",
      "text": "Consider what would be recorded if each candidate were correct, then compare it with logs and traces.",
      "explanation": "You can compare candidate causes using evidence."
    },
    {
      "id": "E",
      "text": "Exclude results that do not fit the initial assessment and do not revisit the candidate causes.",
      "explanation": "Results that do not fit the assessment are also material for revising the hypothesis."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "Intermittent timeouts are occurring in the Orders API. When investigating the cause of the incident, select two incorrect actions.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Testing an incident hypothesis",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
