## fund-observe-107
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 17df009760b38e5f0399ebca7ec009866446374b156c61fc6879fc69c1091630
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "分子は、500ミリ秒以内に成功した対象リクエストの件数",
      "explanation": "成功と数える条件を満たした件数を分子にします。"
    },
    {
      "id": "B",
      "text": "分母は、集計対象の操作に届いたリクエストの総数",
      "explanation": "成功と失敗の両方を含む対象全体が分母です。"
    },
    {
      "id": "C",
      "text": "分母は不要であり、成功した件数だけで割合が求まる",
      "explanation": "割合を求めるためには比較対象となる総数が必要です。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "注文APIの運用チームは、500ミリ秒以内に成功したリクエストの割合をSLIにします。計算式の要素として正しいものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "注文APIの成功率",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
