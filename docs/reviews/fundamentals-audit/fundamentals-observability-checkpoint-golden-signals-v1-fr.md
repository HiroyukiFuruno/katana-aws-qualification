## fundamentals.observability.checkpoint.golden-signals.v1
- locale: fr
- revision: 3
- correct: D,A
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 0e610fba1d9ac6a9d6caf47f7aa0a974a0690191356218fa5a7e03d4c71e45c2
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Observer le temps de réponse, les erreurs, la charge et la capacité",
  "prompt": "Les utilisateurs de l’API de commandes attendent plus longtemps et les files de traitement du serveur s’allongent également. Sélectionnez deux aspects à examiner pour étudier le temps de réponse et la capacité de traitement disponible.",
  "choices": [
    {
      "id": "A",
      "text": "Saturation",
      "explanation": "L’allongement de la file peut indiquer que la capacité de traitement approche de sa limite."
    },
    {
      "id": "B",
      "text": "Volume de trafic",
      "explanation": "Cela indique le volume de requêtes, mais la capacité de traitement encore disponible doit être examinée séparément."
    },
    {
      "id": "C",
      "text": "Taux d’erreur",
      "explanation": "La proportion de traitements échoués et le temps nécessaire pour obtenir une réponse sont deux métriques distinctes."
    },
    {
      "id": "D",
      "text": "Temps de réponse",
      "explanation": "Permet de mesurer le temps pendant lequel les utilisateurs ont attendu une réponse."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch : définitions des statistiques",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "L’allongement de la file peut indiquer que la capacité de traitement approche de sa limite. Le temps d’attente des utilisateurs avant une réponse peut être mesuré.",
    "concept": "Mesurer l’impact sur les utilisateurs avec le temps de réponse et les erreurs."
  }
}
```
