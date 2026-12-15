## fund-release-003
- locale: es
- revision: 2
- correct: A,D
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 71c03a90a8cbe4176e131ead75aec2744ecb25915ff3bfcd6b978566984a277c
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
      "text": "Determinar el porcentaje de solicitudes que se enviará primero a la versión actualizada",
      "explanation": "Esta es una condición para elegir un método que pueda limitar el impacto."
    },
    {
      "id": "B",
      "text": "No investigar la compatibilidad aunque las versiones anterior y actualizada utilicen los mismos datos",
      "explanation": "La compatibilidad de los datos compartidos es necesaria independientemente del método."
    },
    {
      "id": "C",
      "text": "Incluso sin supervisión, cambiar a todos los usuarios de una sola vez",
      "explanation": "La detección de anomalías y la limitación de su impacto se vuelven más difíciles."
    },
    {
      "id": "D",
      "text": "Confirmar la capacidad para ejecutar los entornos en paralelo y el procedimiento de reversión",
      "explanation": "Esto permite evaluar la viabilidad de un método que cambia entre entornos."
    },
    {
      "id": "E",
      "text": "Suponer que elegir un método permite recuperarse automáticamente de cualquier fallo",
      "explanation": "Los problemas relacionados con los datos o las dependencias externas deben comprobarse por separado."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "El equipo de operaciones de una API de reservas puede utilizar capacidad adicional temporal, pero quiere limitar el impacto en los usuarios si una función nueva se comporta de forma anómala. Seleccione dos acciones que deben realizarse al elegir un método.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controladores y estrategias de implementación de Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Elegir un método de lanzamiento según los requisitos",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
