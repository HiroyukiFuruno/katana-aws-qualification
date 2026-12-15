## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: es
- revision: 2
- correct: C
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 5c7fa243b5fe80e842231f4f3b2b5c64af2c559447b331702a7279d69039f402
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "El equipo de operaciones de la API de pedidos quiere verificar la versión actualizada usando solo el 5 % de las solicitudes de producción antes de cambiar a todos los usuarios. Elige un método que cumpla directamente este requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Reemplazo masivo de tareas",
      "explanation": "Reemplazarlo todo de una vez no permite limitar el impacto al 5 % inicial."
    },
    {
      "id": "B",
      "text": "Cambio simultáneo de todas las solicitudes",
      "explanation": "No hay tiempo para validar el tráfico real con una parte de las solicitudes."
    },
    {
      "id": "C",
      "text": "Despliegue canario",
      "explanation": "Al principio, solo se envía una parte de las solicitudes a la versión actualizada."
    },
    {
      "id": "D",
      "text": "Copia de seguridad de la base de datos",
      "explanation": "Una copia de seguridad prepara la restauración; no distribuye el tráfico."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Controladores y estrategias de despliegue de Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Elegir el alcance del tráfico y el método de cambio",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Al principio, solo se envía una parte de las solicitudes a la versión actualizada.",
    "concept": "Distingue entre reemplazar tareas y cambiar el destino al que se envía el tráfico de los usuarios."
  }
}
```
