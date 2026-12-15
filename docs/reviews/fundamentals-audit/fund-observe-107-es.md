## fund-observe-107
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 577fb19433ed0d8a7978d44af4efeccd912907ba1b315d6432c66b89aac0d5cb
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "El numerador es el número de solicitudes objetivo que se completaron correctamente en un plazo de 500 milisegundos",
      "explanation": "El numerador incluye el número de solicitudes que cumplen la condición para contarse como correctas."
    },
    {
      "id": "B",
      "text": "El denominador es el número total de solicitudes que llegaron a la operación incluida en la agregación",
      "explanation": "El denominador es el conjunto objetivo completo, incluidos los éxitos y los errores."
    },
    {
      "id": "C",
      "text": "El denominador no es necesario; la proporción se puede calcular solo con el número de solicitudes correctas",
      "explanation": "Para calcular una proporción se necesita un número total con el que comparar."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "El equipo de operaciones de la API de pedidos utiliza como SLI la proporción de solicitudes que se completaron correctamente en un plazo de 500 milisegundos. Elija dos elementos correctos de la fórmula de cálculo.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: objetivos de nivel de servicio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Tasa de éxito de la API de pedidos",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
