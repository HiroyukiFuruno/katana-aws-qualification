## fund-observe-112
- locale: fr
- revision: 2
- correct: C,E
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 5dcf38379d4aed301d431632d06ddb4cac5e2df65694d61b96f517c20e333686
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
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier le volume de requêtes, l’état des dépendances et les traces des opérations concernées afin de restreindre les causes possibles.",
      "explanation": "La comparaison de plusieurs données aide à valider les causes possibles."
    },
    {
      "id": "B",
      "text": "Pour la même opération d’API, comparer le taux d’erreur et le temps de réponse avant et après la modification, dans des conditions équivalentes.",
      "explanation": "Cela permet de vérifier si l’impact sur les utilisateurs s’est amélioré."
    },
    {
      "id": "C",
      "text": "Considérer la charge CPU comme l’unique cause simplement parce que l’utilisation du processeur et les erreurs 5xx ont augmenté pendant la même période.",
      "explanation": "D’autres facteurs, comme le volume de requêtes, peuvent avoir influencé les deux indicateurs."
    },
    {
      "id": "D",
      "text": "Tester l’atténuation sur une partie de l’environnement et mesurer si la modification réduit les anomalies.",
      "explanation": "Cela permet d’examiner l’efficacité de l’atténuation tout en limitant son impact."
    },
    {
      "id": "E",
      "text": "Comparer directement les taux d’atteinte du SLO avant et après la modification, même lorsque les périodes d’agrégation ou les opérations d’API diffèrent.",
      "explanation": "Lorsque les périodes ou les opérations diffèrent, les requêtes évaluées changent également ; il devient donc difficile de déterminer si l’écart est dû à l’efficacité de l’atténuation."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "La personne responsable de l’API de commandes constate que le nombre d’erreurs HTTP 5xx et l’utilisation du processeur ont tous deux augmenté. Sélectionnez deux réponses incorrectes concernant l’étude de la cause et la vérification de l’efficacité de l’atténuation.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray : traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Évaluer l’atténuation de la charge CPU",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
