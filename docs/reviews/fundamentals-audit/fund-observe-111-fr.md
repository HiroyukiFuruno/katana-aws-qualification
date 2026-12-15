## fund-observe-111
- locale: fr
- revision: 3
- correct: A,D
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: a3626d7269a7d0b0444156a6392e29ac3790cdda49394b963bb10d12d99ba965
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Conclure que le temps d’attente des utilisateurs a également diminué uniquement parce que l’utilisation du processeur a baissé.",
      "explanation": "Mesurer le temps d’attente des utilisateurs et le taux d’erreur afin de vérifier l’impact réel."
    },
    {
      "id": "B",
      "text": "Comparer les temps de réponse et les taux d’erreur avant et après la modification, en conservant la même opération cible, la même durée de période d’agrégation et la même charge.",
      "explanation": "Le fait de conserver les mêmes conditions de comparaison facilite l’analyse de l’impact de la modification."
    },
    {
      "id": "C",
      "text": "Comparer DatabaseConnectionsBorrowLatency de RDS Proxy avant et après la modification afin de déterminer si le temps nécessaire au proxy pour obtenir une connexion à la base de données a diminué.",
      "explanation": "Cette métrique indique, en microsecondes, le temps nécessaire à RDS Proxy pour obtenir une connexion à la base de données. Le temps de réponse de l’API de commandes doit être mesuré séparément."
    },
    {
      "id": "D",
      "text": "Modifier les paramètres de tous les environnements en une seule fois en se fondant uniquement sur le fait que l’attente d’une connexion et le retard des réponses se sont produits simultanément.",
      "explanation": "Une variation simultanée ne suffit pas à établir la cause. Une validation dans certains environnements seulement permet de limiter l’impact."
    },
    {
      "id": "E",
      "text": "Consigner les conditions de la modification, les résultats et les points qui restent inconnus.",
      "explanation": "Cela permet de vérifier ultérieurement le fondement de la décision et de reproduire les mêmes conditions lors d’une enquête ultérieure."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "L’API de commandes se connecte à Amazon RDS for PostgreSQL via Amazon RDS Proxy. La confirmation des commandes est devenue plus lente et l’équipe d’exploitation soupçonne que le temps d’attente avant que RDS Proxy prête une connexion à la base de données en est la cause. Si les paramètres du pool de connexions de RDS Proxy sont modifiés dans certains environnements seulement, sélectionnez deux méthodes incorrectes pour vérifier l’effet obtenu.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Métriques d’Amazon RDS Proxy",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Validation du pool de connexions de la base de données",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
