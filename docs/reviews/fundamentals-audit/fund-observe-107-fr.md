## fund-observe-107
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 879a2947a5a0275fc863fe7aea6cbbc78661cf2db34af66ee8f557a224659bb9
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Le numérateur est le nombre de requêtes cibles réussies en moins de 500 millisecondes",
      "explanation": "Le numérateur correspond au nombre de requêtes qui remplissent la condition pour être comptabilisées comme réussies."
    },
    {
      "id": "B",
      "text": "Le dénominateur est le nombre total de requêtes parvenues à l’opération faisant l’objet de l’agrégation",
      "explanation": "Le dénominateur correspond à l’ensemble de la population cible, qui comprend les réussites et les échecs."
    },
    {
      "id": "C",
      "text": "Le dénominateur est inutile ; la proportion peut être calculée à partir du seul nombre de requêtes réussies",
      "explanation": "Pour calculer une proportion, il faut disposer d’un nombre total servant de référence."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "L’équipe chargée des opérations de l’API de commande utilise comme SLI la proportion de requêtes réussies en moins de 500 millisecondes. Sélectionnez deux éléments corrects de la formule de calcul.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch : objectifs de niveau de service (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Taux de réussite de l’API de commande",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
