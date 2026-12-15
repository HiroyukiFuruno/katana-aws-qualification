## fund-observe-110
- locale: fr
- revision: 2
- correct: B,E
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: a1a1862277442d2bfdf82c0e1659e774102946335cabcd042a6d65e65842988b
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Consigner l’heure de l’incident, l’opération concernée, l’impact sur les utilisateurs et les modifications immédiatement antérieures.",
      "explanation": "Il est ensuite possible de vérifier les journaux et les métriques dans les mêmes conditions."
    },
    {
      "id": "B",
      "text": "Déclarer qu’une métrique est la cause dès qu’elle change au même moment.",
      "explanation": "Un changement simultané ne suffit pas à établir la relation entre la cause et l’effet."
    },
    {
      "id": "C",
      "text": "Établir des causes candidates à partir des données observées et de la configuration du système.",
      "explanation": "Cela permet de relier les causes possibles aux données à vérifier ensuite."
    },
    {
      "id": "D",
      "text": "Réfléchir à ce qui serait enregistré si chaque candidate était correcte, puis comparer avec les journaux et les traces.",
      "explanation": "Les causes candidates peuvent être comparées à l’aide de preuves."
    },
    {
      "id": "E",
      "text": "Exclure les résultats qui ne correspondent pas à l’évaluation initiale et ne pas réexaminer les causes candidates.",
      "explanation": "Les résultats qui ne correspondent pas à l’évaluation servent aussi à corriger l’hypothèse."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "Des dépassements de délai intermittents se produisent sur l’API de commandes. Lorsque le responsable recherche la cause de l’incident, sélectionnez deux mesures incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray : traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Vérifier une hypothèse d’incident",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
