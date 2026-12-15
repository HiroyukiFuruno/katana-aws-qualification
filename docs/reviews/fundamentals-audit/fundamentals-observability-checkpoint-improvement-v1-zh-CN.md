## fundamentals.observability.checkpoint.improvement.v1
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: 2ff39e611ad12cfa4e268cf966820b8e61aaa040044347923e6d5f658c6478d9
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "提出原因假设并衡量对策效果",
  "prompt": "运营人员将订单 API 部署到生产环境后，响应时间变长了。请选择确定此次部署是否为原因的最恰当方法。",
  "choices": [
    {
      "id": "A",
      "text": "在部署后响应变慢时立即确定原因",
      "explanation": "同一时间段内，请求量或依赖项的状态也可能发生了变化。"
    },
    {
      "id": "B",
      "text": "移除延迟指标，使监控面板恢复正常",
      "explanation": "即使显示内容发生变化，也不会缩短用户的等待时间。"
    },
    {
      "id": "C",
      "text": "在相同的负载和聚合条件下比较变更前后，并检查日志和跟踪记录",
      "explanation": "保持比较条件一致，可以将变更的影响与其他因素区分开来。"
    },
    {
      "id": "D",
      "text": "仅根据一次指标就更改响应时间目标",
      "explanation": "在调查这种状态会持续多久之前就更改目标，并不能找出原因。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray：跟踪记录",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "保持比较条件一致，可以将变更的影响与其他因素区分开来。",
    "concept": "在限定范围内验证假设。"
  }
}
```
