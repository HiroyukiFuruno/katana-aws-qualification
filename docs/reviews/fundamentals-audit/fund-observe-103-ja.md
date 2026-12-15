## fund-observe-103
- locale: ja
- revision: 2
- correct: C
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 7a3a58ac75250060488b69850285d6c8bc742b685b59224401f7bf637afb5b65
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
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "最初に見つけたログ1行だけで、全件の失敗原因を確定する",
      "explanation": "1件の記録だけでは対象範囲や別の原因が分かりません。"
    },
    {
      "id": "B",
      "text": "1件のトレースから、1日全体のリクエスト件数を推定して調査を終える",
      "explanation": "1件のトレースは全体の件数を示しません。"
    },
    {
      "id": "C",
      "text": "エラー率を時間別に見て、その時間帯のログとトレースを突き合わせる",
      "explanation": "メトリクスで範囲を絞り、同じ時間帯の個別データで原因を調べます。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "注文APIで断続的にエラーが発生しています。担当者が異常の時間帯を絞り、失敗したリクエストをたどる手順として適切なものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: 基本的な可観測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "異常時刻からログとトレースへ",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
