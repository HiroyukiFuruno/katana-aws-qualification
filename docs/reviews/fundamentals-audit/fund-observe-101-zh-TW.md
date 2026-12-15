## fund-observe-101
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 60101c1ac6c0400af5dfd19248348dfe27c1cc24ca559378a3bb57f236f9a232
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "12 點時段每分鐘的請求數。",
      "explanation": "以相同的彙總間隔測量相同的操作，就能比較流入量的變化趨勢。"
    },
    {
      "id": "B",
      "text": "一筆訂單請求經過的服務順序。",
      "explanation": "可以透過追蹤查看處理路徑，但這不是對流入量變化趨勢的彙總。"
    },
    {
      "id": "C",
      "text": "某個請求產生的例外訊息。",
      "explanation": "可以透過日誌調查特定故障，但無法了解所有請求的流入量。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "訂單 API 的營運人員以相同的時間間隔，比較昨天和今天 12 點時段 API 收到的請求數有何變化。請選擇要顯示在圖表中的一項指標。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "使用 Amazon CloudWatch 指標",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "比較請求流入量",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
