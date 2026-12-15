## fundamentals.observability.checkpoint.golden-signals.v1
- locale: zh-TW
- revision: 3
- correct: D,A
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 40fbf0dbceb4aa346947a3440b125c13f15a02d90ccb8bf02fff1ec6b1d9ab02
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "觀測回應時間、錯誤、負載和處理能力",
  "prompt": "訂單 API 的使用者等待時間變長，伺服器的處理佇列也在增加。營運人員調查回應時間和處理能力餘裕時，請選出應查看的兩個面向。",
  "choices": [
    {
      "id": "A",
      "text": "飽和度",
      "explanation": "佇列變長可能表示處理能力已接近上限。"
    },
    {
      "id": "B",
      "text": "流量量",
      "explanation": "這可以了解請求量，但還需要另外調查處理能力還有多少餘裕。"
    },
    {
      "id": "C",
      "text": "錯誤率",
      "explanation": "處理失敗的比例和回應所需的時間是不同的指標。"
    },
    {
      "id": "D",
      "text": "回應時間",
      "explanation": "可以測量使用者等待回應的時間。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch：統計資料定義",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "佇列變長可能表示處理能力已接近上限。可以測量使用者等待回應的時間。",
    "concept": "使用回應時間和錯誤來衡量對使用者的影響。"
  }
}
```
