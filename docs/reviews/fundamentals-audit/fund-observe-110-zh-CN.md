## fund-observe-110
- locale: zh-CN
- revision: 2
- correct: B,E
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: c7599908394cc593321f7a12fc7f2cfa9ed816ea35a4e189cfa4a421ac8d39c5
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "记录发生时间、目标操作、对用户的影响以及紧接之前的变更。",
      "explanation": "之后可以在相同条件下检查日志和指标。"
    },
    {
      "id": "B",
      "text": "一项指标同时发生变化时，就确定它是原因。",
      "explanation": "仅凭同时发生变化，无法了解因果关系。"
    },
    {
      "id": "C",
      "text": "根据观测数据和系统配置提出可能的原因。",
      "explanation": "这样可以将可能的原因与接下来要检查的数据联系起来。"
    },
    {
      "id": "D",
      "text": "思考每个候选原因成立时会记录什么，并与日志和跟踪记录进行对照。",
      "explanation": "可以利用证据比较候选原因。"
    },
    {
      "id": "E",
      "text": "排除不符合最初判断的结果，不重新审视候选原因。",
      "explanation": "不符合判断的结果也可以作为修正假设的依据。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "订单 API 间歇性发生超时。负责人调查故障原因时，请选择两项错误的处理方式。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray：跟踪记录",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "验证故障假设",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
