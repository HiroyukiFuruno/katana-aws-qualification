## fundamentals.observability.checkpoint.objectives.v1
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 1d95a75b76fc09c82674b09dcb1a406e63e68e3b5f12854029c140471b4be503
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "品質の指標と目標を決める",
  "prompt": "注文APIの運用チームは、CloudWatchでリクエストごとに正否を判定し、成功率99.9%以上を目指すSLOを設定します。成功率と目標の達成を判定するために必要な項目を2つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "集計対象の操作と、どの応答を成功と数えるか",
      "explanation": "対象と成功条件が揃っていれば、他の担当者も同じ方法で成功率を計算できます。"
    },
    {
      "id": "B",
      "text": "目標値の99.9%と、対象リクエストを数える集計の対象期間。",
      "explanation": "リクエスト単位のSLOでは、どの期間の件数を集計し、その割合がどの目標値を満たすかを確かめます。"
    },
    {
      "id": "C",
      "text": "表示するSLOの名称だけ",
      "explanation": "名称を決めても、品質の測り方や達成条件は決まりません。"
    },
    {
      "id": "D",
      "text": "アラートの通知先だけ",
      "explanation": "通知先は、達成度の計算に必要な条件ではありません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "対象と成功条件が揃っていれば、他の担当者も同じ方法で成功率を計算できます。 目標を評価するには、割合と集計対象になる期間の両方が必要です。",
    "concept": "SLIは測る値、SLOはその値について達成したい目標です。"
  }
}
```
