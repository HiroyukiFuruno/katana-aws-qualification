## fund-observe-105
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: d5b3dae3c3aae12b0c8729db5fe71ba086f19408c307251c874460d044ac413f
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricの分布を変えても平均だけでtail latencyを判断せず、percentile等を比較する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "斷定 CPU 使用率上升就是原因，不檢查其他指標。",
      "explanation": "請求量增加等因素可能同時導致這兩種現象。"
    },
    {
      "id": "B",
      "text": "查看相同時間範圍的請求數，以及依操作分類的回應時間。",
      "explanation": "這樣可以確認負載變化以及受到影響的操作。"
    },
    {
      "id": "C",
      "text": "從日誌與追蹤記錄調查相依服務的錯誤或逾時。",
      "explanation": "這可作為判斷是否存在其他原因的依據。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-105",
  "objectiveId": "golden-signals",
  "prompt": "中午時段的訂單 API 中，CPU 使用率和 HTTP 5xx 錯誤數量同時上升。請選擇一項作為調查原因時最初採取的錯誤做法。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch：統計資料定義",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "CPU 使用率與錯誤的關係",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
