## fund-observe-104
- locale: zh-CN
- revision: 2
- correct: D
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: 112fd292336d0071875bec8f07107d87a57d29fa2910d78d5109bb7f18ff9cd7
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "通过响应时间可以了解处理所需的时间。",
      "explanation": "这是捕捉用户等待时间的指标。"
    },
    {
      "id": "B",
      "text": "通过错误，可以调查处理失败的次数和失败率。",
      "explanation": "失败次数和失败率都属于用于查看错误的指标。"
    },
    {
      "id": "C",
      "text": "通过流量，可以调查在一定时间内收到的请求量。",
      "explanation": "这可以帮助了解服务承受的负载。"
    },
    {
      "id": "D",
      "text": "饱和度表示 HTTP 请求成功的比例。",
      "explanation": "饱和度表示 CPU 或处理能力接近其上限的程度。成功率需要单独计算。"
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "订单 API 的运营团队选择了响应时间、错误、流量和饱和度作为监控项目。请选择一项错误地描述了它们各自作用的说明。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch：统计数据定义",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "四个观测角度的作用",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
