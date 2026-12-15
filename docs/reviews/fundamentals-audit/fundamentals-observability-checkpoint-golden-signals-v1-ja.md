## fundamentals.observability.checkpoint.golden-signals.v1
- locale: ja
- revision: 3
- correct: D,A
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 0e8e06af440c239a09b1fb8f58385d1b2a31865e4934694f245211e0d938d477
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "応答時間、エラー、負荷、処理能力を観測する",
  "prompt": "注文APIの利用者が待つ時間が伸び、サーバーの処理待ちも増えています。運用担当者が応答時間と処理能力の余裕を調べるときに見る観点を2つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "飽和度",
      "explanation": "待ち行列が伸びるのは、処理能力が限界に近い可能性を示します。"
    },
    {
      "id": "B",
      "text": "トラフィック量",
      "explanation": "要求の量は分かりますが、処理能力にどれほど余裕があるかは別に調べます。"
    },
    {
      "id": "C",
      "text": "エラー率",
      "explanation": "処理に失敗した割合と、応答までにかかる時間は別の指標です。"
    },
    {
      "id": "D",
      "text": "応答時間",
      "explanation": "利用者が応答を待った時間を測れます。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: 統計の定義",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "待ち行列が伸びるのは、処理能力が限界に近い可能性を示します。 利用者が応答を待った時間を測れます。",
    "concept": "応答時間とエラーで利用者への影響を測ります。"
  }
}
```
