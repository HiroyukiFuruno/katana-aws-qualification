## fundamentals.observability.checkpoint.golden-signals.v1
- locale: es
- revision: 3
- correct: D,A
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 2978ba209a71efb2c784dd39f07a7f4141543419e714a0835dc2632f21fd136c
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Observar el tiempo de respuesta, los errores, la carga y la capacidad",
  "prompt": "Los usuarios de la API de pedidos esperan más tiempo y las colas de procesamiento del servidor también están creciendo. Elija dos aspectos que debe examinar el operador al investigar el tiempo de respuesta y la capacidad de procesamiento disponible.",
  "choices": [
    {
      "id": "A",
      "text": "Saturación",
      "explanation": "Una cola que crece puede indicar que la capacidad de procesamiento se acerca a su límite."
    },
    {
      "id": "B",
      "text": "Volumen de tráfico",
      "explanation": "Esto muestra el volumen de solicitudes, pero la cantidad de capacidad de procesamiento disponible debe investigarse por separado."
    },
    {
      "id": "C",
      "text": "Tasa de errores",
      "explanation": "La proporción de procesamientos fallidos y el tiempo hasta recibir una respuesta son métricas diferentes."
    },
    {
      "id": "D",
      "text": "Tiempo de respuesta",
      "explanation": "Permite medir cuánto tiempo esperaron los usuarios una respuesta."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: definiciones de las estadísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "Una cola que crece puede indicar que la capacidad de procesamiento se acerca a su límite. Se puede medir el tiempo que los usuarios esperaron una respuesta.",
    "concept": "Mida el impacto sobre los usuarios con el tiempo de respuesta y los errores."
  }
}
```
