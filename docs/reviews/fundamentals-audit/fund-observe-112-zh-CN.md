## fund-observe-112
- locale: zh-CN
- revision: 2
- correct: C,E
- asset SHA: 182006ed3096cb5d832671a8846db0d27c1425b35e21ff8adc3a26ef8bd1e9ff
- question SHA: fb0ff8615c28d090d4d4dbb86c4b5f173d3f67a55c8631c57615177fdc9a063b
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "检查请求量、依赖项的状态以及相关操作的跟踪记录，以缩小可能原因的范围。",
      "explanation": "比较多个数据点有助于验证可能的原因。"
    },
    {
      "id": "B",
      "text": "针对同一 API 操作，在条件一致的情况下比较变更前后的错误率和响应时间。",
      "explanation": "这样可以确认对用户的影响是否有所改善。"
    },
    {
      "id": "C",
      "text": "仅因为 CPU 利用率和 5xx 错误在同一时间段增加，就将 CPU 负载视为唯一原因。",
      "explanation": "请求量等其他因素可能同时影响了两者。"
    },
    {
      "id": "D",
      "text": "在部分环境中试用缓解措施，并测量该变更是否减少了异常。",
      "explanation": "在限制影响的同时，可以调查缓解措施是否有效。"
    },
    {
      "id": "E",
      "text": "即使聚合时间段或 API 操作不同，也直接比较变更前后的 SLO 达成率。",
      "explanation": "如果时间段或操作不同，所评估的请求也会发生变化，因此很难判断差异是否由缓解措施的效果造成。"
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "订单 API 的负责人注意到，HTTP 5xx 错误数和 CPU 利用率都上升了。请选择两项关于调查原因和确认缓解措施效果的不当做法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray：跟踪记录",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "评估 CPU 负载缓解措施",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
