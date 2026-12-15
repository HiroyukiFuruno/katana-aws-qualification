## fundamentals.observability.checkpoint.signals.v1
- locale: es
- revision: 2
- correct: B
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: e1877b125c730b8690cb4a7ae5f8a848f4ca887e365289234f8a0829c308a46f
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Encontrar anomalías y rastrear una sola solicitud",
  "prompt": "La persona responsable de las operaciones de la API de pedidos investiga, en una solicitud lenta, si el servicio de inventario o el servicio de pagos tardó más. Elija los datos más adecuados que debe utilizar.",
  "choices": [
    {
      "id": "A",
      "text": "El tiempo de respuesta medio de la API de pedidos durante una hora",
      "explanation": "Un valor agregado no muestra cuánto tiempo tardó cada servicio en una solicitud concreta."
    },
    {
      "id": "B",
      "text": "La traza de la solicitud de destino y el tiempo empleado en cada llamada",
      "explanation": "Una traza registra el tiempo de cada paso de procesamiento a lo largo de la ruta de una solicitud."
    },
    {
      "id": "C",
      "text": "Una línea de registro del momento en que se inició la API de pedidos",
      "explanation": "Un registro de inicio no muestra el tiempo de procesamiento de la solicitud de destino."
    },
    {
      "id": "D",
      "text": "El nombre del SLO de la API de pedidos",
      "explanation": "El nombre del SLO por sí solo no permite inspeccionar llamadas individuales."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: observabilidad fundamental",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "Una traza registra el tiempo de cada paso de procesamiento a lo largo de la ruta de una solicitud.",
    "concept": "Utilice métricas para acotar el alcance de una anomalía."
  }
}
```
