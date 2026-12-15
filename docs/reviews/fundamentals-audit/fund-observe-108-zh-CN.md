## fund-observe-108
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: a19b137aecd75a4b1e4f97e3051f2be12edd1218744eb4d773e77c17351edfe2
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "调查是没有订单请求到达，还是测量处理停止了",
      "explanation": "这两种情况都可能导致无法获取指标。"
    },
    {
      "id": "B",
      "text": "将无法获取指标的时间段视为正常，不确认原因",
      "explanation": "如果测量已经停止，这样会让问题一直未被发现。"
    },
    {
      "id": "C",
      "text": "检查通过其他路径汇总的请求数，以及测量处理的运行状态",
      "explanation": "分开观测路径后，可以区分没有请求的状态和测量已停止的状态。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "监控订单 API 成功率的负责人发现，只有在某个时间段内无法获取指标。请选择一种错误的处理方式。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch：服务级别目标（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "无法获取指标的时间段",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
