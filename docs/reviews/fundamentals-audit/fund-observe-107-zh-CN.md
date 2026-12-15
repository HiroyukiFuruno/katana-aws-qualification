## fund-observe-107
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: 9a7d50ef6dbc1768b2dc50237661be8e02c6c6281a9249a60949123a482ffc60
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "分子是 500 毫秒内成功的目标请求数",
      "explanation": "分子应为满足成功计数条件的请求数。"
    },
    {
      "id": "B",
      "text": "分母是到达所统计操作的请求总数",
      "explanation": "分母是包含成功和失败在内的整个目标总体。"
    },
    {
      "id": "C",
      "text": "不需要分母，仅凭成功请求数即可求出比例",
      "explanation": "要计算比例，需要一个用于比较的总数。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "订单 API 运营团队将 500 毫秒内成功的请求比例作为 SLI。请选择计算公式中正确的两个要素。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch：服务级别目标（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "订单 API 成功率",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
