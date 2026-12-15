## fundamentals.observability.checkpoint.signals.v1
- locale: ja
- revision: 2
- correct: B
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 0f285cdb10f92173406857198ae7e0bc0b10911339e7f27f485eb92ec993e789
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "異常を見つけ、1件の処理をたどる",
  "prompt": "注文APIの運用担当者は、応答が遅かったリクエスト1件について、在庫サービスと決済サービスのどちらに時間がかかったかを調べます。使うデータとして最も適切なものを1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "注文APIの1時間の平均応答時間",
      "explanation": "集計値から、特定の1件で各サービスにかかった時間は分かりません。"
    },
    {
      "id": "B",
      "text": "対象リクエストのトレースと、各呼び出しにかかった時間",
      "explanation": "トレースは1件の経路に沿って処理ごとの時間を記録します。"
    },
    {
      "id": "C",
      "text": "注文APIが起動したときのログ1行",
      "explanation": "起動時の記録は、対象リクエストの処理時間を示しません。"
    },
    {
      "id": "D",
      "text": "注文APIのSLOの名前",
      "explanation": "SLOの名前だけでは個々の呼び出しを確認できません。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: 基本的な可観測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "トレースは1件の経路に沿って処理ごとの時間を記録します。",
    "concept": "メトリクスで異常の範囲を絞ります。"
  }
}
```
