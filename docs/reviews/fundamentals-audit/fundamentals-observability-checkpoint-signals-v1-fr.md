## fundamentals.observability.checkpoint.signals.v1
- locale: fr
- revision: 2
- correct: B
- asset SHA: 72b8292dbc1cc78962bf8b9cfed107c0c865348f5280b2c956aac4f2d68f75b5
- question SHA: ee9858ba5a2901be1d2a81f6370186bc8cc908627f733ad5adf26d701c55a665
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Détecter les anomalies et suivre une requête unique",
  "prompt": "La personne chargée de l’exploitation de l’API de commandes cherche à déterminer, pour une requête lente, si le service d’inventaire ou le service de paiement a pris le plus de temps. Sélectionnez les données les plus appropriées.",
  "choices": [
    {
      "id": "A",
      "text": "Le temps de réponse moyen de l’API de commandes sur une heure",
      "explanation": "Une valeur agrégée ne permet pas de connaître le temps pris par chaque service pour une requête précise."
    },
    {
      "id": "B",
      "text": "La trace de la requête concernée et le temps pris par chaque appel",
      "explanation": "Une trace enregistre le temps de chaque étape de traitement sur le chemin d’une requête."
    },
    {
      "id": "C",
      "text": "Une ligne de journal datant du démarrage de l’API de commandes",
      "explanation": "Un enregistrement de démarrage n’indique pas le temps de traitement de la requête concernée."
    },
    {
      "id": "D",
      "text": "Le nom du SLO de l’API de commandes",
      "explanation": "Le nom du SLO seul ne permet pas d’examiner les appels individuels."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework : observabilité fondamentale",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "Une trace enregistre le temps de chaque étape de traitement sur le chemin d’une requête.",
    "concept": "Utiliser les métriques pour restreindre la portée d’une anomalie."
  }
}
```
