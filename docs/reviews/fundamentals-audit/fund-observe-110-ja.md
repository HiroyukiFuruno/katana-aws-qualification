## fund-observe-110
- locale: ja
- revision: 2
- correct: B,E
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: afb67e32a995465a1e62a0bf5e876d715719cc794c9a7da72a964290f51b4d58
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
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "発生時刻、対象操作、利用者への影響、直前の変更を記録する",
      "explanation": "後から同じ条件でログやメトリクスを確認できます。"
    },
    {
      "id": "B",
      "text": "一つのメトリクスが同時に変わった時点で、それを原因と確定する",
      "explanation": "同時に変わることだけでは原因と結果の関係は分かりません。"
    },
    {
      "id": "C",
      "text": "観測データとシステム構成から、原因の候補を立てる",
      "explanation": "考えられる原因と、次に確認するデータを結び付けられます。"
    },
    {
      "id": "D",
      "text": "各候補が正しければ何が記録されるか考え、ログやトレースと照らし合わせる",
      "explanation": "原因の候補を証拠で比較できます。"
    },
    {
      "id": "E",
      "text": "最初の見立てに合わない結果を除外し、原因の候補を見直さない",
      "explanation": "見立てに合わない結果も、仮説を修正する材料です。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "注文APIで断続的にタイムアウトが起きています。担当者が障害の原因を調べるとき、誤っている対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: トレース",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "障害の仮説を検証する",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
