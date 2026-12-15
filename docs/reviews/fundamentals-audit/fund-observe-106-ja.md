## fund-observe-106
- locale: ja
- revision: 2
- correct: B,E
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: caa0d2e7384dca30f196f0d6dd249d7f9bb5002f968f7618a66de9bd12f2517b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "平均応答時間が変わらないことを根拠に、遅いリクエストはないと判断する",
      "explanation": "一部の大幅な遅れは、平均値だけでは見えない場合があります。"
    },
    {
      "id": "B",
      "text": "同じAPI操作を対象に、同じ長さの集計期間のp95応答時間を比べる",
      "explanation": "比較条件を揃えると、遅い側のリクエストの変化を追えます。"
    },
    {
      "id": "C",
      "text": "CPU使用率から応答時間を推定し、実際の応答時間は測らない",
      "explanation": "内部のリソース使用率だけでは、利用者が待った時間を特定できません。"
    },
    {
      "id": "D",
      "text": "操作や集計期間が異なるp95を直接比較する",
      "explanation": "比較条件の違いが、値の違いに見えることがあります。"
    },
    {
      "id": "E",
      "text": "同じ時間帯のリクエスト数や処理待ちの件数も確認する",
      "explanation": "負荷や処理能力が原因候補になるか判断できます。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "注文APIの平均応答時間は先週と同程度ですが、一部の利用者から遅いと連絡がありました。担当者が影響と原因を調べる方法を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: 統計の定義",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "一部の遅いリクエストの分析",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
