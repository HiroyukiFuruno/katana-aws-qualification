## fundamentals.observability.checkpoint.objectives.v1
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: cd9550190e0e46fbba7441d4719331b0a324793e3b980f50a4e57467ba39fc0c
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Definir las métricas y los objetivos de calidad",
  "prompt": "El equipo de operaciones de la API de pedidos utiliza CloudWatch para determinar si cada solicitud tiene éxito o falla y establece un SLO con una meta de tasa de éxito de al menos el 99,9 %. Seleccione dos elementos necesarios para determinar la tasa de éxito y si se ha alcanzado el objetivo.",
  "choices": [
    {
      "id": "A",
      "text": "Las operaciones incluidas en la agregación y qué respuestas cuentan como correctas",
      "explanation": "Cuando se definen el alcance y los criterios de éxito, otros miembros del equipo también pueden calcular la tasa de éxito de la misma manera."
    },
    {
      "id": "B",
      "text": "El valor objetivo del 99,9 % y el período de agregación durante el que se cuentan las solicitudes incluidas.",
      "explanation": "En un SLO por solicitud, hay que comprobar qué período de solicitudes se debe agregar y qué valor objetivo debe alcanzar el porcentaje resultante."
    },
    {
      "id": "C",
      "text": "Solo el nombre del SLO que se mostrará",
      "explanation": "Elegir un nombre no determina cómo se mide la calidad ni las condiciones para alcanzar el objetivo."
    },
    {
      "id": "D",
      "text": "Solo el destino de las notificaciones de alerta",
      "explanation": "El destino de las notificaciones no es una condición necesaria para calcular el cumplimiento del objetivo."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: objetivos de nivel de servicio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "Cuando se definen el alcance y los criterios de éxito, otros miembros del equipo también pueden calcular la tasa de éxito de la misma manera. Para evaluar el objetivo se necesitan tanto el porcentaje como el período durante el que se agregan las solicitudes incluidas.",
    "concept": "Un SLI es el valor que se mide, mientras que un SLO es el objetivo que se desea alcanzar para ese valor."
  }
}
```
