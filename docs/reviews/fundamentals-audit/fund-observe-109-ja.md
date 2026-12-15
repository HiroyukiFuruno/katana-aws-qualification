## fund-observe-109
- locale: ja
- revision: 3
- correct: A,D
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: e4bc3ffd1278c33ae464eec054b2580dcdb67ec84a398974cdf75185bf562e2a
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
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "注文確定操作のどの結果を成功として数えるか、成功率の目標値と評価期間を決める。",
      "explanation": "何を分母・分子に数え、どの期間の結果を目標と照合するかが明確になります。"
    },
    {
      "id": "B",
      "text": "暦月の結果と直近28日間の結果を、同じ期間の結果として扱う。",
      "explanation": "開始日と終了日が異なり、異なるリクエストが含まれることがあります。"
    },
    {
      "id": "C",
      "text": "担当者への通知だけ設定し、通知後の確認手順を決めない。",
      "explanation": "通知を受けても、最初に何を確認するか判断できません。"
    },
    {
      "id": "D",
      "text": "データが届かない場合に、注文がなかったのか計測が停止したのかを切り分ける手順を決め、通知後に使えるようにする。",
      "explanation": "データが届かないだけでは、成功率の目標を満たしたか判断できません。注文がなかったのか計測が停止したのかを切り分ければ、担当者が次の対応を判断できます。"
    },
    {
      "id": "E",
      "text": "対象リクエストの総件数を数えず、成功件数だけで目標の達成を判断する。",
      "explanation": "成功件数だけでは成功率を計算できません。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "注文APIの運用担当者は、注文確定リクエストのうち、成功した割合が目標を満たすかをAmazon CloudWatch Application SignalsのリクエストベースのSLOで評価します。担当者は、計測データが途切れた場合も対応できるようにしたいと考えています。SLOとアラートの運用を設計する対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch サービスレベル目標",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "注文APIのSLOとアラートを設計する",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
