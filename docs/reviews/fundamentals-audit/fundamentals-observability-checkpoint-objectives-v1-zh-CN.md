## fundamentals.observability.checkpoint.objectives.v1
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: fe70a431bc644bfc224113f0a3aa63fbd090ea0f2bb88f8efcb0ff17263ca1b0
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "确定质量指标和目标",
  "prompt": "订单 API 的运营团队使用 CloudWatch 判断每个请求是否成功，并设置以成功率至少达到 99.9% 为目标的 SLO。请选择确定成功率以及目标是否达成所需的两项内容。",
  "choices": [
    {
      "id": "A",
      "text": "要纳入聚合的操作，以及哪些响应计为成功",
      "explanation": "确定了范围和成功条件后，其他团队成员也可以用相同的方法计算成功率。"
    },
    {
      "id": "B",
      "text": "99.9% 的目标值，以及统计目标请求数量的聚合时间段。",
      "explanation": "对于按请求计算的 SLO，需要确认统计哪个时间段的请求，以及所得比例必须达到哪个目标值。"
    },
    {
      "id": "C",
      "text": "仅显示的 SLO 名称",
      "explanation": "确定名称并不能确定质量的衡量方式或目标达成条件。"
    },
    {
      "id": "D",
      "text": "仅告警通知目标",
      "explanation": "通知目标不是计算达成度所需的条件。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch：服务级别目标（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "确定了范围和成功条件后，其他团队成员也可以用相同的方法计算成功率。要评估目标，既需要比例，也需要统计目标请求的时间段。",
    "concept": "SLI 是要衡量的值，SLO 是针对该值希望达成的目标。"
  }
}
```
