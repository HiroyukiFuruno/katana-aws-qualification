## fundamentals.observability.checkpoint.golden-signals.v1
- locale: zh-CN
- revision: 3
- correct: D,A
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: 807a29ec2a75e71af33343bef8bf6e957205996f6b846896a25908003ed3e57b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "观测响应时间、错误、负载和处理能力",
  "prompt": "订单 API 的用户等待时间变长，服务器的处理队列也在增长。运维人员调查响应时间和处理能力余量时，应选择要查看的两个方面。",
  "choices": [
    {
      "id": "A",
      "text": "饱和度",
      "explanation": "队列增长可能表明处理能力已接近上限。"
    },
    {
      "id": "B",
      "text": "流量量",
      "explanation": "这可以了解请求量，但还需要另外调查处理能力还剩多少余量。"
    },
    {
      "id": "C",
      "text": "错误率",
      "explanation": "处理失败的比例与响应所需的时间是不同的指标。"
    },
    {
      "id": "D",
      "text": "响应时间",
      "explanation": "可以测量用户等待响应的时间。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch：统计信息定义",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "队列增长可能表明处理能力已接近上限。可以测量用户等待响应的时间。",
    "concept": "使用响应时间和错误来衡量对用户的影响。"
  }
}
```
