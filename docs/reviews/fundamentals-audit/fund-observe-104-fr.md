## fund-observe-104
- locale: fr
- revision: 2
- correct: D
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: de8f0a950e463c1c890a3ebfbc3bf07dde1b76763c38b8e294a1e723a0bb87bc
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "La latence permet de connaître le temps nécessaire au traitement.",
      "explanation": "Cette métrique mesure le temps d’attente des utilisateurs."
    },
    {
      "id": "B",
      "text": "Pour les erreurs, examinez le nombre d’opérations ayant échoué et le taux d’échec.",
      "explanation": "Le nombre d’échecs et le taux d’échec sont tous deux des métriques permettant d’observer les erreurs."
    },
    {
      "id": "C",
      "text": "Pour le trafic, examinez le volume de requêtes reçues pendant une période donnée.",
      "explanation": "Cela permet de comprendre la charge imposée au service."
    },
    {
      "id": "D",
      "text": "La saturation désigne la proportion de requêtes HTTP réussies.",
      "explanation": "La saturation indique à quel point le CPU ou la capacité de traitement est proche de sa limite. Le taux de réussite est calculé séparément."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "L’équipe d’exploitation de l’API de commandes a choisi la latence, les erreurs, le trafic et la saturation comme éléments à surveiller. Sélectionnez une description incorrecte de leurs rôles respectifs.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch : définitions des statistiques",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Le rôle des quatre perspectives",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
