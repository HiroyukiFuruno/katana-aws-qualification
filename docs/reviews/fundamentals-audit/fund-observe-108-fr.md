## fund-observe-108
- locale: fr
- revision: 2
- correct: B
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: b5a1cac4e62ab907738ff16428baf16b1b410e09fa03547133792f6c8627bb8c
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
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier si aucune requête de commande n’est arrivée ou si le processus de mesure s’est arrêté",
      "explanation": "Dans les deux cas, il peut être impossible de récupérer les métriques."
    },
    {
      "id": "B",
      "text": "Considérer comme normale la période pendant laquelle les métriques ne peuvent pas être récupérées et ne pas en rechercher la cause",
      "explanation": "Si la mesure s’est arrêtée, le problème passera inaperçu."
    },
    {
      "id": "C",
      "text": "Vérifier le nombre de requêtes agrégé par une autre voie ainsi que l’état de fonctionnement du processus de mesure",
      "explanation": "La séparation des voies d’observation permet de distinguer l’absence de requêtes de l’arrêt de la mesure."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "La personne qui surveille le taux de réussite de l’API de commande remarque qu’il est impossible de récupérer les métriques pendant une certaine période. Sélectionnez une manière incorrecte de traiter cette période.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch : objectifs de niveau de service (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Périodes pendant lesquelles les métriques ne peuvent pas être récupérées",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
