## fund-observe-106
- locale: zh-CN
- revision: 2
- correct: B,E
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: e257edb57aafcb67da13bdc393a1ba1eed09c3e186108ed480a42ca23bceadf0
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "以平均响应时间没有变化为依据，判断不存在缓慢请求",
      "explanation": "仅凭平均值可能无法发现部分请求的大幅延迟。"
    },
    {
      "id": "B",
      "text": "针对相同的 API 操作，比较长度相同的聚合时间段的 p95 响应时间",
      "explanation": "统一比较条件后，就可以跟踪较慢请求的变化。"
    },
    {
      "id": "C",
      "text": "根据 CPU 使用率估算响应时间，而不测量实际响应时间",
      "explanation": "仅凭内部资源使用率无法确定用户等待的时间。"
    },
    {
      "id": "D",
      "text": "直接比较操作或聚合时间段不同的 p95 值",
      "explanation": "比较条件的差异可能会被误认为是数值的差异。"
    },
    {
      "id": "E",
      "text": "同时检查相同时间段内的请求数和处理等待中的项目数",
      "explanation": "这样可以判断负载或处理能力是否可能是原因。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "订单 API 的平均响应时间与上周大致相同，但部分用户反馈速度很慢。请选择两种供负责人调查影响和原因的方法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch：统计信息定义",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "分析部分缓慢的请求",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
