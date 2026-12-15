## fund-observe-102
- locale: es
- revision: 2
- correct: B
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: dfbc746f49077a78537e9d25470b51c84835c8b41c74c0af850c2c76bbbffa2a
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "El uso medio de CPU del servidor de la API",
      "explanation": "El uso de CPU no muestra cuánto tiempo tardó una solicitud específica en cada destino de llamada."
    },
    {
      "id": "B",
      "text": "La hora de inicio y el tiempo de procesamiento de cada llamada registrados en la traza de la solicitud",
      "explanation": "Puede seguir la solicitud en cuestión y determinar qué fue lento en cada servicio."
    },
    {
      "id": "C",
      "text": "El valor objetivo del tiempo de respuesta establecido por el equipo",
      "explanation": "Un valor objetivo es un estándar de calidad, no un registro del tiempo real de la llamada."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "La API de pedidos es lenta y un operador investiga qué llamada a un servicio dependiente tardó tiempo en un pedido. Seleccione un tipo de datos adecuado.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Observabilidad básica",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Identificación de llamadas lentas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
