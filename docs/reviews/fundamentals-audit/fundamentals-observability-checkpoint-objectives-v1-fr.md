## fundamentals.observability.checkpoint.objectives.v1
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 401e184c2e9a77d1ff35722eef3d6ee7162fadd3f968dd7f3b052b744ce92b6c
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Définir les métriques et les objectifs de qualité",
  "prompt": "L’équipe d’exploitation de l’API de commandes utilise CloudWatch pour déterminer la réussite ou l’échec de chaque requête et définit un SLO visant un taux de réussite d’au moins 99,9 %. Sélectionnez deux éléments nécessaires pour déterminer le taux de réussite et vérifier si l’objectif est atteint.",
  "choices": [
    {
      "id": "A",
      "text": "Les opérations incluses dans l’agrégation et les réponses considérées comme réussies",
      "explanation": "Lorsque le périmètre et les critères de réussite sont définis, les autres membres de l’équipe peuvent calculer le taux de réussite de la même manière."
    },
    {
      "id": "B",
      "text": "La valeur cible de 99,9 % et la période d’agrégation pendant laquelle compter les requêtes concernées.",
      "explanation": "Pour un SLO au niveau des requêtes, il faut vérifier quelle période de requêtes agréger et quelle valeur cible le pourcentage obtenu doit atteindre."
    },
    {
      "id": "C",
      "text": "Uniquement le nom du SLO à afficher",
      "explanation": "Définir un nom ne détermine ni la manière de mesurer la qualité ni les conditions d’atteinte de l’objectif."
    },
    {
      "id": "D",
      "text": "Uniquement la destination des notifications d’alerte",
      "explanation": "La destination des notifications ne fait pas partie des conditions nécessaires au calcul de l’atteinte de l’objectif."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch : objectifs de niveau de service (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "Lorsque le périmètre et les critères de réussite sont définis, les autres membres de l’équipe peuvent calculer le taux de réussite de la même manière. Pour évaluer l’objectif, il faut à la fois le pourcentage et la période sur laquelle les requêtes concernées sont agrégées.",
    "concept": "Un SLI est la valeur mesurée, tandis qu’un SLO est l’objectif à atteindre pour cette valeur."
  }
}
```
