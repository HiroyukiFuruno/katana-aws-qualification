## fund-observe-104
- locale: es
- revision: 2
- correct: D
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 387ea245ca0d656bea6feb47d2cf1c7c7b6c07f668e7b995d4b49c5ff995ff07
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "La latencia permite conocer el tiempo que tardó el procesamiento.",
      "explanation": "Esta métrica captura el tiempo de espera de los usuarios."
    },
    {
      "id": "B",
      "text": "En cuanto a los errores, se investigan el número de operaciones fallidas y la tasa de errores.",
      "explanation": "Tanto el número de errores como la tasa de errores son métricas para observar los errores."
    },
    {
      "id": "C",
      "text": "En cuanto al tráfico, se investiga el volumen de solicitudes recibidas durante un período determinado.",
      "explanation": "Esto permite conocer la carga aplicada al servicio."
    },
    {
      "id": "D",
      "text": "La saturación se refiere a la proporción de solicitudes HTTP correctas.",
      "explanation": "La saturación indica lo cerca que están la CPU o la capacidad de procesamiento de su límite. La tasa de éxito se calcula por separado."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "El equipo de operaciones de la API de pedidos eligió la latencia, los errores, el tráfico y la saturación como elementos de supervisión. Seleccione una descripción incorrecta de sus respectivas funciones.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: definiciones de estadísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "La función de las cuatro perspectivas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
