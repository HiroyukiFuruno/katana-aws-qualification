## fund-observe-111
- locale: es
- revision: 3
- correct: A,D
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 0deedaf2a34bf81cab98cee916b926c38b31d6bd3c0f4cf68f90399d2ea56d1b
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concluir que el tiempo de espera de los usuarios también se redujo únicamente porque disminuyó la utilización de la CPU.",
      "explanation": "Medir el tiempo que esperaron los usuarios y la tasa de errores para comprobar el impacto real."
    },
    {
      "id": "B",
      "text": "Comparar los tiempos de respuesta y las tasas de errores antes y después del cambio, manteniendo iguales la operación objetivo, la duración del período de agregación y la carga.",
      "explanation": "Mantener iguales las condiciones de comparación facilita investigar el impacto del cambio."
    },
    {
      "id": "C",
      "text": "Comparar DatabaseConnectionsBorrowLatency de RDS Proxy antes y después del cambio para investigar si se redujo el tiempo que tarda el proxy en obtener una conexión de base de datos.",
      "explanation": "Esta métrica muestra, en microsegundos, cuánto tardó RDS Proxy en obtener una conexión de base de datos. El tiempo de respuesta de la API de pedidos se mide por separado."
    },
    {
      "id": "D",
      "text": "Cambiar los ajustes de todos los entornos a la vez basándose únicamente en que la espera de conexión y el retraso de las respuestas ocurrieron simultáneamente.",
      "explanation": "La ocurrencia simultánea de los cambios por sí sola no permite determinar la causa. Validar solo algunos entornos puede limitar el impacto."
    },
    {
      "id": "E",
      "text": "Registrar las condiciones del cambio, los resultados y los puntos que aún no se conocen.",
      "explanation": "Esto permite comprobar posteriormente la base de la decisión y reproducir las mismas condiciones en una investigación posterior."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "La API de pedidos se conecta a Amazon RDS for PostgreSQL mediante Amazon RDS Proxy. La confirmación de los pedidos se ha vuelto más lenta y el equipo de operaciones sospecha que la causa es el tiempo de espera hasta que RDS Proxy presta una conexión de base de datos. Si se cambian los ajustes del grupo de conexiones de RDS Proxy solo en algunos entornos, seleccione dos métodos incorrectos para verificar el efecto.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Métricas de Amazon RDS Proxy",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Validación del grupo de conexiones de la base de datos",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
