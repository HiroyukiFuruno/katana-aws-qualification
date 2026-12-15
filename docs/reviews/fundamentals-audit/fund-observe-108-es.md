## fund-observe-108
- locale: es
- revision: 2
- correct: B
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: fe162fbd34ea68e2cde5e58ecc9d35f198cec83b10814b7c1f8d71c80d822e89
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
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Investigar si no llegó ninguna solicitud de pedido o si el proceso de medición se detuvo",
      "explanation": "Cualquiera de las dos situaciones puede impedir obtener métricas."
    },
    {
      "id": "B",
      "text": "Considerar normal el período en el que no se pueden obtener métricas y no comprobar la causa",
      "explanation": "Si la medición se ha detenido, el problema pasará inadvertido."
    },
    {
      "id": "C",
      "text": "Comprobar el número de solicitudes agregado mediante otra ruta y el estado operativo del proceso de medición",
      "explanation": "Separar las rutas de observación permite distinguir entre un estado sin solicitudes y un estado en el que la medición se ha detenido."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "La persona que supervisa la tasa de éxito de la API de pedidos observa que no se pueden obtener métricas durante un período determinado. Elija una forma incorrecta de tratar este período.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: objetivos de nivel de servicio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Períodos en los que no se pueden obtener métricas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
