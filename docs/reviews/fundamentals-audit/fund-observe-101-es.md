## fund-observe-101
- locale: es
- revision: 3
- correct: A
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: a116aafb702e889b5c48306c6dca4484954c9a6393124170074a08e5263de31e
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "El número de solicitudes por minuto durante la hora del mediodía.",
      "explanation": "Medir la misma operación con el mismo intervalo de agregación permite comparar la tendencia del volumen entrante."
    },
    {
      "id": "B",
      "text": "El orden de los servicios por los que pasó una solicitud de pedido.",
      "explanation": "Una traza puede mostrar la ruta de procesamiento, pero esto no es una agregación de la tendencia del volumen entrante."
    },
    {
      "id": "C",
      "text": "El mensaje de excepción generado por una solicitud.",
      "explanation": "Los registros permiten investigar un fallo concreto, pero no muestran el volumen entrante de todas las solicitudes."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "El responsable de operaciones de una API de pedidos compara cómo cambió el número de solicitudes que llegaron a la API entre la hora del mediodía de ayer y la de hoy, usando el mismo intervalo de tiempo. Elija una métrica para mostrar en el gráfico.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Uso de métricas de Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "Comparar el volumen de solicitudes",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
