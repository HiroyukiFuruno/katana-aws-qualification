## fund-observe-101
- locale: ja
- revision: 3
- correct: A
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 4840e037ef29aa41af78c4550df55fe74745d893783be6eb660d11315f2673ea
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "12時台の1分ごとのリクエスト件数。",
      "explanation": "同じ操作を同じ集計間隔で測れば、流入量の推移を比較できます。"
    },
    {
      "id": "B",
      "text": "1件の注文リクエストが通ったサービスの順序。",
      "explanation": "トレースで処理経路を確認できますが、流入量の推移の集計にはなりません。"
    },
    {
      "id": "C",
      "text": "あるリクエストで発生した例外メッセージ。",
      "explanation": "ログから特定の失敗を調べられますが、全リクエストの流入量は分かりません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "注文APIの運用担当者は、昨日と今日の12時台で、APIに届いたリクエストの件数がどのように変化したかを、同じ時間間隔で比較します。グラフに表示するメトリクスを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch メトリクスの使用",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "リクエスト流入量を比較する",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
