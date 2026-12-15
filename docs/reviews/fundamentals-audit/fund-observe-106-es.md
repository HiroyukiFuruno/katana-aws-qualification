## fund-observe-106
- locale: es
- revision: 2
- correct: B,E
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 9eb1191e34e406f5c46bbc6fa60299516f762d72eefab0b3ee7318a60e016824
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concluir que no hay solicitudes lentas porque el tiempo de respuesta medio no ha cambiado",
      "explanation": "Es posible que algunos retrasos considerables no sean visibles únicamente a partir del promedio."
    },
    {
      "id": "B",
      "text": "Comparar los tiempos de respuesta p95 de períodos de agregación de la misma duración para la misma operación de API",
      "explanation": "Usar las mismas condiciones de comparación permite seguir los cambios en las solicitudes más lentas."
    },
    {
      "id": "C",
      "text": "Estimar el tiempo de respuesta a partir de la utilización de la CPU y no medir el tiempo de respuesta real",
      "explanation": "La utilización interna de los recursos por sí sola no permite determinar cuánto tiempo esperaron los usuarios."
    },
    {
      "id": "D",
      "text": "Comparar directamente valores p95 de operaciones o períodos de agregación diferentes",
      "explanation": "Las diferencias en las condiciones de comparación pueden parecer diferencias en los valores."
    },
    {
      "id": "E",
      "text": "Comprobar también el número de solicitudes y el número de elementos en espera de procesamiento durante el mismo período",
      "explanation": "Esto ayuda a determinar si la carga o la capacidad de procesamiento podría ser una causa."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "El tiempo de respuesta medio de la API de pedidos es aproximadamente el mismo que la semana pasada, pero algunos usuarios han informado de lentitud. Elija dos formas de investigar el impacto y la causa.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: definiciones de estadísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Análisis de algunas solicitudes lentas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
