## fund-observe-108
- locale: ja
- revision: 2
- correct: B
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 2d458111878641d976d24d9330f7a77010e1eb2a8a5a4cff790f28769b587eb7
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "注文リクエストが来なかったのか、計測処理が止まったのかを調べる",
      "explanation": "どちらの場合もメトリクスを取得できない可能性があります。"
    },
    {
      "id": "B",
      "text": "メトリクスを取得できない時間帯は正常とみなし、原因を確認しない",
      "explanation": "計測の停止が起きていた場合、そのまま見逃します。"
    },
    {
      "id": "C",
      "text": "別の経路で集計したリクエスト数や、計測処理の稼働状況を確認する",
      "explanation": "観測経路を分けると、要求がない状態と計測が止まった状態を切り分けられます。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "注文APIの成功率を監視する担当者が、ある時間帯だけメトリクスを取得できないことに気づきました。この時間帯の扱いとして誤っている対応を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "メトリクスを取得できない時間帯",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
