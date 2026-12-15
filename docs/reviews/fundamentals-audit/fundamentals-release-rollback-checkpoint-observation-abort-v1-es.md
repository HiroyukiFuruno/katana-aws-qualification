## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: es
- revision: 4
- correct: D
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 0bcdcca5b22a9975e11cd6249ce7c76e5f6ea32a1fd7f4b65ff107b16b3ed672
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Antes del despliegue canario, la persona responsable de operar la API de pedidos decidió detener el despliegue y volver a la versión anterior si la tasa de finalización de pedidos de la nueva versión quedaba por debajo del límite. Tras observar el número necesario de casos en la nueva versión, que procesa el 5 % de la producción, la tasa quedó por debajo del límite. ¿Qué debe hacer primero?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Ampliar al total las solicitudes enviadas a la nueva versión.",
      "explanation": "Al cumplirse la condición de abortar, aumentaría el número de usuarios afectados por el mismo problema."
    },
    {
      "id": "B",
      "text": "Detener la supervisión de la tasa de finalización de pedidos y continuar el despliegue.",
      "explanation": "Desactivar la supervisión no resuelve el empeoramiento de la tasa de finalización."
    },
    {
      "id": "C",
      "text": "Detener la versión anterior y pasar todo el tráfico a la nueva versión.",
      "explanation": "Se perdería el destino que permite volver a la versión anterior."
    },
    {
      "id": "D",
      "text": "Detener la ampliación del despliegue y redirigir las solicitudes a la versión anterior siguiendo el procedimiento acordado previamente.",
      "explanation": "Se cumple la condición definida de antemano y se puede evitar ampliar el impacto."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Configuración de alarmas y reversión en AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Establecer las condiciones para ampliar el alcance del despliegue y para interrumpirlo",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Como se han cumplido las condiciones de interrupción, la recuperación puede comenzar sin ampliar el impacto.",
    "concept": "Antes del despliegue, determina los elementos de supervisión, el tiempo de observación y las condiciones de interrupción."
  }
}
```
