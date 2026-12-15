## fund-observe-101
- locale: fr
- revision: 3
- correct: A
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: b51e89ef7c4b735542a4e7faabe3fa7e62f6c638ba7667d4d051dfa5b5b688a7
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Le nombre de requêtes par minute entre 12 h et 13 h.",
      "explanation": "Mesurer la même opération avec le même intervalle d’agrégation permet de comparer l’évolution du volume des requêtes."
    },
    {
      "id": "B",
      "text": "L’ordre des services traversés par une seule requête de commande.",
      "explanation": "Une trace permet d’examiner le chemin de traitement, mais ce n’est pas une agrégation de l’évolution du volume des requêtes."
    },
    {
      "id": "C",
      "text": "Le message d’exception produit par une requête donnée.",
      "explanation": "Les journaux permettent d’examiner un échec précis, mais ils ne donnent pas le volume des requêtes reçues."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "La personne chargée de l’exploitation de l’API de commande compare le nombre de requêtes reçues par l’API hier et aujourd’hui sur le créneau de 12 h à 13 h, avec le même intervalle d’agrégation. Sélectionnez une métrique à afficher sur le graphique.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Métriques Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "Comparer le volume des requêtes",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
