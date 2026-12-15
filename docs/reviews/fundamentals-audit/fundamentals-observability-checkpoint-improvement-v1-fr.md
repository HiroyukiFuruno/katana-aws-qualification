## fundamentals.observability.checkpoint.improvement.v1
- locale: fr
- revision: 2
- correct: C
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 2d16d1536fd9245f222ab6fb3fcacd3a12cea0bd8a063da035d5d5c42973d313
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Formuler des hypothèses sur les causes et mesurer l’efficacité des mesures",
  "prompt": "Après le déploiement de l’API de commandes en production par un responsable d’exploitation, le temps de réponse augmente. Sélectionnez la méthode la plus appropriée pour déterminer si ce déploiement en est la cause.",
  "choices": [
    {
      "id": "A",
      "text": "Confirmer la cause dès que la réponse devient plus lente immédiatement après le déploiement",
      "explanation": "Le volume de requêtes ou l’état des dépendances a également pu changer au cours de la même période."
    },
    {
      "id": "B",
      "text": "Supprimer la métrique de latence et rétablir le tableau de bord de supervision",
      "explanation": "Modifier l’affichage ne réduit pas le temps d’attente des utilisateurs."
    },
    {
      "id": "C",
      "text": "Comparer la situation avant et après la modification avec la même charge et les mêmes conditions d’agrégation, puis vérifier également les journaux et les traces",
      "explanation": "Le fait de conserver les mêmes conditions de comparaison permet de distinguer l’impact de la modification des autres facteurs."
    },
    {
      "id": "D",
      "text": "Modifier l’objectif de temps de réponse sur la base d’une seule métrique",
      "explanation": "Modifier l’objectif avant d’examiner la durée de cet état ne permet pas d’en déterminer la cause."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray : traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Le fait de conserver les mêmes conditions de comparaison permet de distinguer l’impact de la modification des autres facteurs.",
    "concept": "Les hypothèses se vérifient dans un périmètre restreint."
  }
}
```
