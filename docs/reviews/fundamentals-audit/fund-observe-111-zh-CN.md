## fund-observe-111
- locale: zh-CN
- revision: 3
- correct: A,D
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: c920e7093253aebadc5e316f51d7fd8fef420dda8c16539ccde5068684ff444e
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "仅凭 CPU 使用率下降，就判断用户的等待时间也缩短了。",
      "explanation": "测量用户等待的时间和错误率，以确认实际影响。"
    },
    {
      "id": "B",
      "text": "在更改前后比较响应时间和错误率，同时保持目标操作、统计周期长度和负载一致。",
      "explanation": "保持比较条件一致后，更容易调查更改的影响。"
    },
    {
      "id": "C",
      "text": "比较 RDS Proxy 的 DatabaseConnectionsBorrowLatency 在更改前后的值，调查代理获取数据库连接所需的时间是否缩短。",
      "explanation": "此指标以微秒表示 RDS Proxy 获取数据库连接所需的时间。订单 API 的响应时间需要单独测量。"
    },
    {
      "id": "D",
      "text": "仅以连接等待和响应延迟同时发生为依据，一次性更改所有环境的设置。",
      "explanation": "仅凭同时发生的变化无法确定原因。在部分环境中进行验证可以限制影响。"
    },
    {
      "id": "E",
      "text": "记录更改的条件、结果以及仍不清楚的问题。",
      "explanation": "这样之后可以确认判断依据，并在下一次调查中复现相同条件。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "订单 API 通过 Amazon RDS Proxy 连接到 Amazon RDS for PostgreSQL。订单确认变慢了，运维人员怀疑这是因为 RDS Proxy 将数据库连接借出之前的等待时间过长。如果只在部分环境中更改 RDS Proxy 的连接池设置，请选择两项不正确的效果验证方法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS Proxy 指标",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "验证数据库连接池",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
