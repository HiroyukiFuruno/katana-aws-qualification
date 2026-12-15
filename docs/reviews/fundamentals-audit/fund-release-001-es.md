## fund-release-001
- locale: es
- revision: 2
- correct: A
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: ce0fe824e76a32c2605b2b31b3beb354b2e97879d4597dbc39a16f57302ce9f6
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Como implementación canaria, procesar las solicitudes restantes con la versión que está actualmente en ejecución",
      "explanation": "Puede verificar los resultados de la versión actualizada mientras mantiene limitado el alcance inicial del lanzamiento."
    },
    {
      "id": "B",
      "text": "Detener todas las instancias de la versión actualmente en ejecución antes de lanzar la versión actualizada",
      "explanation": "Si se detiene la versión actualmente en ejecución, no se podrán procesar las solicitudes restantes."
    },
    {
      "id": "C",
      "text": "En una actualización gradual, reemplazar siempre todas las tareas simultáneamente",
      "explanation": "En una actualización gradual, las tareas se reemplazan de forma secuencial."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "La persona responsable de actualizar una API de pagos primero envía parte de las solicitudes de producción a la versión actualizada y valida los resultados. Seleccione una descripción correcta de este método.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controladores y estrategias de implementación de Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Método de lanzamiento gradual para una pequeña parte del tráfico",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
