## fundamentals.observability.checkpoint.improvement.v1
- locale: ja
- revision: 2
- correct: C
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: d4179246f14a96c4633aa89df61bf30eb92eb70f61c841105447a49b3a05989a
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "原因の仮説を立て、対策の効果を測る",
  "prompt": "運用担当者が注文APIを本番に出した後、応答時間が伸びました。今回のデプロイが原因かを確かめる方法として、最も適切なものを1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "デプロイの直後に遅くなった時点で原因を確定する",
      "explanation": "同じ時間帯に要求量や依存先の状態が変わった可能性もあります。"
    },
    {
      "id": "B",
      "text": "遅延のメトリクスを外し、監視画面を正常に戻す",
      "explanation": "表示が変わっても利用者の待ち時間は短くなりません。"
    },
    {
      "id": "C",
      "text": "負荷と集計条件を揃えて変更前後を比べ、ログとトレースも確認する",
      "explanation": "比較条件を揃え、変更の影響と他の要因を切り分けます。"
    },
    {
      "id": "D",
      "text": "一度のメトリクスだけで応答時間の目標を変更する",
      "explanation": "その状態がどの程度続くのかを調べる前に目標を変更しても、原因は分かりません。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: トレース",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "比較条件を揃え、変更の影響と他の要因を切り分けます。",
    "concept": "仮説は範囲を絞って検証します。"
  }
}
```
