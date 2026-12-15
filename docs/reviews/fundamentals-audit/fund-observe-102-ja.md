## fund-observe-102
- locale: ja
- revision: 2
- correct: B
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: ea1cc06c1b446202e83024134a1afa983ca0eb9f80e82b7ac09f4a20cacac701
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "APIサーバーのCPU使用率の平均",
      "explanation": "CPU使用率からは、特定のリクエストの呼び出し先ごとの時間は分かりません。"
    },
    {
      "id": "B",
      "text": "リクエストのトレースに記録された、呼び出しごとの開始時刻と処理時間",
      "explanation": "対象リクエストをたどり、各サービスで何が遅かったか確認できます。"
    },
    {
      "id": "C",
      "text": "チームが決めた応答時間の目標値",
      "explanation": "目標値は品質の基準であり、実際の呼び出し時間の記録ではありません。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "注文APIが遅く、1件の注文でどの依存サービスの呼び出しに時間がかかったかを運用担当者が調べます。適切なデータを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: 基本的な可観測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "遅い呼び出しの特定",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
