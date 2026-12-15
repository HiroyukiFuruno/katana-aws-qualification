## fund-observe-102
- locale: fr
- revision: 2
- correct: B
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 4fec19e2b1ad0d5909cd6a08e0486ac61d3bdfb0f4a49b0b83ed7009d3013dba
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "L’utilisation moyenne du processeur du serveur d’API",
      "explanation": "L’utilisation du processeur n’indique pas le temps passé par destination d’appel pour une requête précise."
    },
    {
      "id": "B",
      "text": "L’heure de début et la durée de traitement de chaque appel, enregistrées dans la trace de la requête",
      "explanation": "Vous pouvez suivre la requête concernée et déterminer ce qui était lent dans chaque service."
    },
    {
      "id": "C",
      "text": "La valeur cible du temps de réponse définie par l’équipe",
      "explanation": "Une valeur cible est une référence de qualité, et non un relevé de la durée réelle des appels."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "L’API de commandes est lente et un opérateur cherche à déterminer quel appel de service dépendant a pris du temps pour une commande. Sélectionnez un type de données approprié.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework : Observabilité de base",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Identifier les appels lents",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
