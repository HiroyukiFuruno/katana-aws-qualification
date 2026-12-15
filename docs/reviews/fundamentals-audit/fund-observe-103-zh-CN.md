## fund-observe-103
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: d2a4dbea76e5f6b48f658168196d54163b5f016841579fd616663102d9032f2d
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
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "仅根据最先找到的一行日志确定所有失败的原因。",
      "explanation": "仅凭一条记录无法了解问题范围或其他可能的原因。"
    },
    {
      "id": "B",
      "text": "根据一条跟踪记录估算全天的请求总数，然后结束调查。",
      "explanation": "一条跟踪记录无法表示请求总数。"
    },
    {
      "id": "C",
      "text": "按小时查看错误率，然后对照该时间段的日志和跟踪记录。",
      "explanation": "使用指标缩小范围，然后利用同一时间段的单条数据调查原因。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "订单 API 间歇性地发生错误。请选择一种适当的步骤，用于缩小异常发生的时间段并追踪失败的请求。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework：基本可观测性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "从异常时间定位日志和跟踪记录",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
