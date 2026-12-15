## fund-observe-109
- locale: fr
- revision: 3
- correct: A,D
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 620c2f99d1487efc051a24b84b207d9b96c960eeea8182de9b315c89fe8a9b7d
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Définir quels résultats de l’opération de confirmation comptent comme réussites, ainsi que la cible du taux de réussite et la période d’évaluation.",
      "explanation": "Le numérateur et le dénominateur, ainsi que la période pendant laquelle les résultats sont comparés à l’objectif, sont ainsi explicites."
    },
    {
      "id": "B",
      "text": "Traiter les résultats du mois civil et ceux des 28 derniers jours comme les résultats de la même période.",
      "explanation": "Les dates de début et de fin diffèrent et les requêtes incluses peuvent donc être différentes."
    },
    {
      "id": "C",
      "text": "Configurer uniquement une notification à la personne responsable, sans définir la procédure de vérification après la notification.",
      "explanation": "Même après la notification, il n’est pas possible de déterminer quoi vérifier en premier."
    },
    {
      "id": "D",
      "text": "Définir une procédure permettant de distinguer l’absence de commandes de l’arrêt de la mesure lorsque les données n’arrivent plus, et la rendre disponible après la notification.",
      "explanation": "L’absence de données ne suffit pas pour conclure que l’objectif de taux de réussite est atteint. Distinguer une absence de commandes d’une interruption de la mesure aide à décider de la suite."
    },
    {
      "id": "E",
      "text": "Ne pas compter le nombre total de requêtes ciblées et juger l’atteinte de l’objectif uniquement d’après le nombre de réussites.",
      "explanation": "Le nombre de réussites seul ne permet pas de calculer un taux de réussite."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "La personne chargée de l’exploitation de l’API de commande évalue, avec un SLO basé sur les requêtes d’Amazon CloudWatch Application Signals, si la proportion de requêtes de confirmation de commande réussies atteint l’objectif. Elle veut aussi pouvoir intervenir lorsque les données de mesure sont interrompues. Sélectionnez deux mesures à intégrer à l’exploitation du SLO et des alertes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Objectifs de niveau de service CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Concevoir le SLO et les alertes de l’API de commande",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
