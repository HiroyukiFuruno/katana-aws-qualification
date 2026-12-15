## fund-observe-109
- locale: es
- revision: 3
- correct: A,D
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: cb9120bf1acac5d6955519acfe800d5d64badadb93451b0c261c897813835d27
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Definir qué resultados de la operación de confirmación de pedidos cuentan como correctos, así como el objetivo de la tasa de éxito y el período de evaluación.",
      "explanation": "Esto aclara qué se cuenta en el denominador y el numerador y qué período se compara con el objetivo."
    },
    {
      "id": "B",
      "text": "Tratar los resultados del mes natural y los resultados de los últimos 28 días como resultados del mismo período.",
      "explanation": "Sus fechas de inicio y fin son distintas, por lo que pueden incluir solicitudes diferentes."
    },
    {
      "id": "C",
      "text": "Configurar solo una notificación al responsable y no definir un procedimiento de comprobación posterior.",
      "explanation": "Aunque reciba una notificación, el responsable no sabrá qué comprobar primero."
    },
    {
      "id": "D",
      "text": "Definir un procedimiento para distinguir si no hubo pedidos o si se detuvo la medición cuando no llegan datos, de modo que pueda usarse después de una notificación.",
      "explanation": "La falta de datos no permite concluir que se alcanzó el objetivo de tasa de éxito. Distinguir entre la ausencia de pedidos y un fallo de medición ayuda a decidir cómo actuar."
    },
    {
      "id": "E",
      "text": "No contar el total de solicitudes objetivo y decidir si se cumplió el objetivo usando solo el número de solicitudes correctas.",
      "explanation": "La tasa de éxito no puede calcularse solo con el número de solicitudes correctas."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "El responsable de operaciones de una API de pedidos evalúa si el porcentaje de solicitudes de confirmación de pedidos correctas cumple el objetivo mediante un SLO basado en solicitudes de Amazon CloudWatch Application Signals. También quiere poder actuar si dejan de llegar datos de medición. Elija dos acciones para operar el SLO y las alertas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Objetivos de nivel de servicio de Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Diseñar un SLO y alertas para una API de pedidos",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
