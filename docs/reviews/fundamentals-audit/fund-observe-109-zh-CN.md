## fund-observe-109
- locale: zh-CN
- revision: 3
- correct: A,D
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: f363c7d3d92f6546d212ad1528ff33dfd45b299c3e7e2b514b428d29b8555cd4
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
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "确定订单确认操作的哪些结果计为成功，以及成功率的目标值和评估期间。",
      "explanation": "这样可以明确要将哪些内容计入分母和分子，以及要将哪个期间的结果与目标进行比较。"
    },
    {
      "id": "B",
      "text": "将日历月的结果和最近 28 天的结果作为相同期间的结果处理。",
      "explanation": "开始日期和结束日期不同，所包含的请求也可能不同。"
    },
    {
      "id": "C",
      "text": "只设置向负责人发送的通知，不确定通知后的检查步骤。",
      "explanation": "即使收到通知，也无法判断首先要检查什么。"
    },
    {
      "id": "D",
      "text": "确定数据未到达时，是没有订单还是测量停止的区分步骤，确保负责人收到通知后可以按该步骤处理。",
      "explanation": "仅凭数据缺失无法判断成功率是否达标。区分没有订单和监测中断，有助于负责人决定下一步措施。"
    },
    {
      "id": "E",
      "text": "不统计目标请求的总数，仅根据成功请求数判断是否达到目标。",
      "explanation": "仅凭成功请求数无法计算成功率。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "订单 API 的运维人员使用 Amazon CloudWatch Application Signals 的基于请求的 SLO，评估订单确认请求中成功请求的比例是否达到目标。负责人希望即使测量数据中断也能采取措施。请选择两项用于设计 SLO 和警报运营的措施。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch 服务级别目标",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "设计订单 API 的 SLO 和警报",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
