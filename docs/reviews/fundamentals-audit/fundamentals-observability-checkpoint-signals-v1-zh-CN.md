## fundamentals.observability.checkpoint.signals.v1
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: dbf387b76ba2ca7b82ba4e25cfb543ff0604964b7246973e43d3c981830d24c2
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "发现异常并跟踪单个请求",
  "prompt": "订单 API 的运维人员要调查一个响应缓慢的请求，确定库存服务和支付服务中哪一个耗时更长。请选择最适合使用的数据。",
  "choices": [
    {
      "id": "A",
      "text": "订单 API 一小时内的平均响应时间",
      "explanation": "聚合值无法说明某个特定请求在每项服务上耗费了多少时间。"
    },
    {
      "id": "B",
      "text": "目标请求的跟踪记录以及每次调用所耗费的时间",
      "explanation": "跟踪记录会沿着单个请求的路径记录每个处理步骤的耗时。"
    },
    {
      "id": "C",
      "text": "订单 API 启动时的一行日志",
      "explanation": "启动记录无法显示目标请求的处理时间。"
    },
    {
      "id": "D",
      "text": "订单 API 的 SLO 名称",
      "explanation": "仅凭 SLO 名称无法检查单个调用。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework：基础可观测性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "跟踪记录会沿着单个请求的路径记录每个处理步骤的耗时。",
    "concept": "使用指标缩小异常范围。"
  }
}
```
