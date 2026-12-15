## fund-observe-103
- locale: es
- revision: 2
- correct: C
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 9892ea1530a61069aa6a89a6474fe1fba7df0df9c2b0722bf2aa4d1fbf6e0188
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Determinar la causa de todos los errores basándose únicamente en la primera línea de registro encontrada.",
      "explanation": "Un solo registro no permite conocer el alcance del problema ni otras posibles causas."
    },
    {
      "id": "B",
      "text": "Estimar el número total de solicitudes de todo el día a partir de una traza y finalizar la investigación.",
      "explanation": "Una traza no indica el número total de solicitudes."
    },
    {
      "id": "C",
      "text": "Consultar la tasa de errores por hora y, después, correlacionar los registros y las trazas de ese período.",
      "explanation": "Use métricas para acotar el alcance y, después, investigue la causa mediante datos individuales del mismo período."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "Se producen errores intermitentes en la API de pedidos. Seleccione un procedimiento adecuado para acotar el período de la anomalía y rastrear las solicitudes fallidas.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: observabilidad básica",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "De los momentos anómalos a los registros y las trazas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
