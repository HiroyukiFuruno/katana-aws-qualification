## fund-observe-112
- locale: ja
- revision: 2
- correct: C,E
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: ba10118ad05ea590f476216869385befd94906276aa080668ee18de72484cc38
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "リクエスト数、依存先の状態、対象操作のトレースを確認して原因候補を絞る",
      "explanation": "複数のデータを比べると、原因の候補を検証できます。"
    },
    {
      "id": "B",
      "text": "同じAPI操作について、条件を揃えて変更前後のエラー率と応答時間を比べる",
      "explanation": "利用者への影響が改善したかを確認できます。"
    },
    {
      "id": "C",
      "text": "CPU使用率と5xxエラーが同じ時間帯に増えたことだけで、CPU負荷を唯一の原因とする",
      "explanation": "要求量などの別の要因が両方に影響した可能性が残ります。"
    },
    {
      "id": "D",
      "text": "一部の環境で対策を試し、その変更で異常が減るか測る",
      "explanation": "影響を限定しながら、対策が効いたかを調べられます。"
    },
    {
      "id": "E",
      "text": "集計の対象期間やAPI操作が異なっていても、変更前後のSLO達成率をそのまま比べる。",
      "explanation": "期間や操作が異なると対象リクエストが変わるので、対策の効果による差かどうか判断しにくくなります。"
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "注文APIの担当者は、HTTP 5xxエラーの件数とCPU使用率がともに上がったことに気づきました。原因の調査や対策の効果確認について、誤っている対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: トレース",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "CPU負荷の対策を評価する",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
