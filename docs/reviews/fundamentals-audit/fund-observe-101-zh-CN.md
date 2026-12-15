## fund-observe-101
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: c9ff8f54225352eb6e4c598adb60c7b26f5b23c6a73b1717f98e7253534cb8c9
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "12 点时段每分钟的请求数。",
      "explanation": "以相同的汇总间隔测量相同的操作，就能比较流入量的变化趋势。"
    },
    {
      "id": "B",
      "text": "一个订单请求经过的服务顺序。",
      "explanation": "可以通过跟踪查看处理路径，但这不是对流入量变化趋势的汇总。"
    },
    {
      "id": "C",
      "text": "某个请求产生的异常消息。",
      "explanation": "可以通过日志调查特定故障，但无法了解所有请求的流入量。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "订单 API 的运维人员将昨天和今天 12 点时段 API 收到的请求数按相同时间间隔进行比较，以了解其变化。请选择一个要显示在图表中的指标。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "使用 Amazon CloudWatch 指标",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "比较请求流入量",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
