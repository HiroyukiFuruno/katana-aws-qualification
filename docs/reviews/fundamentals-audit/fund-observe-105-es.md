## fund-observe-105
- locale: es
- revision: 2
- correct: A
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: b87ab6e7209bd58445fdf38def1223f2b78e58a974fd9c8944a054946c9b99b4
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricの分布を変えても平均だけでtail latencyを判断せず、percentile等を比較する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concluir que el aumento del uso de la CPU es la causa y no comprobar ninguna otra métrica.",
      "explanation": "Un aumento del volumen de solicitudes, entre otros factores, podría haber causado ambas cosas."
    },
    {
      "id": "B",
      "text": "Compruebe el número de solicitudes del mismo período y la latencia por operación.",
      "explanation": "Esto permite comprobar los cambios en la carga y las operaciones afectadas."
    },
    {
      "id": "C",
      "text": "Investigue los errores o los tiempos de espera de las dependencias mediante registros y trazas.",
      "explanation": "Esto proporciona información para determinar si existe otra causa."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-105",
  "objectiveId": "golden-signals",
  "prompt": "Durante el día, la API de pedidos registró aumentos simultáneos en el uso de la CPU y en el número de errores HTTP 5xx. Seleccione una respuesta inicial incorrecta para investigar la causa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: definiciones de estadísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Relación entre el uso de la CPU y los errores",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
