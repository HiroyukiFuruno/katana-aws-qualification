## fund-observe-106
- locale: fr
- revision: 2
- correct: B,E
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: dda908af3fce9d00212e4698e9602b760fb8cbc54beebdcea9e4d77c8a77a8b3
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Conclure qu’il n’y a pas de requêtes lentes puisque le temps de réponse moyen n’a pas changé",
      "explanation": "Certains retards importants peuvent ne pas être visibles à partir de la seule moyenne."
    },
    {
      "id": "B",
      "text": "Comparer les temps de réponse p95 sur des périodes d’agrégation de même durée pour la même opération d’API",
      "explanation": "Le fait d’utiliser les mêmes conditions de comparaison permet de suivre l’évolution des requêtes les plus lentes."
    },
    {
      "id": "C",
      "text": "Estimer le temps de réponse à partir de l’utilisation du processeur et ne pas mesurer le temps de réponse réel",
      "explanation": "La seule utilisation des ressources internes ne permet pas de déterminer combien de temps les utilisateurs ont attendu."
    },
    {
      "id": "D",
      "text": "Comparer directement des valeurs p95 correspondant à des opérations ou à des périodes d’agrégation différentes",
      "explanation": "Les différences entre les conditions de comparaison peuvent sembler être des différences entre les valeurs."
    },
    {
      "id": "E",
      "text": "Vérifier également le nombre de requêtes et le nombre d’éléments en attente de traitement pendant la même période",
      "explanation": "Cela permet de déterminer si la charge ou la capacité de traitement peut être en cause."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "Le temps de réponse moyen de l’API de commande est à peu près le même que la semaine dernière, mais certains utilisateurs ont signalé une lenteur. Sélectionnez deux méthodes permettant au responsable d’examiner l’impact et la cause.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch : définitions des statistiques",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Analyse de certaines requêtes lentes",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
