## fund-observe-103
- locale: fr
- revision: 2
- correct: C
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: 42685903c2b11a62a4de6e2f24488f4994a5c6516f1c4cb63198febbc1397a69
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
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Déterminer la cause de tous les échecs à partir de la seule première ligne de journal trouvée.",
      "explanation": "Un seul enregistrement ne permet pas de connaître l’étendue du problème ni les autres causes possibles."
    },
    {
      "id": "B",
      "text": "Estimer le nombre total de requêtes pour toute la journée à partir d’une seule trace, puis mettre fin à l’investigation.",
      "explanation": "Une seule trace n’indique pas le nombre total de requêtes."
    },
    {
      "id": "C",
      "text": "Examiner le taux d’erreur par heure, puis mettre en correspondance les journaux et les traces de cette période.",
      "explanation": "Utilisez les métriques pour délimiter l’étendue, puis recherchez la cause à l’aide de données individuelles de la même période."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "Des erreurs se produisent par intermittence dans l’API de commandes. Sélectionnez une procédure appropriée pour délimiter la période de l’anomalie et suivre les requêtes ayant échoué.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework : observabilité de base",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Des heures anormales aux journaux et aux traces",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
