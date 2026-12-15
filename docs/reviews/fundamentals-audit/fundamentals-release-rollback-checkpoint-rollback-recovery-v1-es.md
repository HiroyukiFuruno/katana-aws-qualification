## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 3c215ad6a4a9476156ac4313d12903055e186a026dc968e6c8c66a472c6cca39
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "La versión actualizada de la API de pedidos tiene un defecto. El formato de los datos y las dependencias no han cambiado, y la versión anterior sigue funcionando. Elige una acción que restablezca el procesamiento de los usuarios lo antes posible.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Ejecutar el procedimiento de reversión a la versión anterior y comprobar el procesamiento real de los pedidos",
      "explanation": "Como se ha confirmado la compatibilidad, se puede cambiar a la versión anterior."
    },
    {
      "id": "B",
      "text": "Seguir cambiando a la versión actualizada hasta que termine la investigación",
      "explanation": "Es inadecuado porque amplía el impacto del incidente."
    },
    {
      "id": "C",
      "text": "Volver a escribir todos los pedidos por si acaso",
      "explanation": "No hay indicios de que sea necesario volver a escribir los datos."
    },
    {
      "id": "D",
      "text": "Detener solo las notificaciones de supervisión",
      "explanation": "Detener las notificaciones no restablece el procesamiento de los usuarios."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Reversión y nuevo despliegue en AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Elegir la reversión a la versión anterior y la aplicación de la versión corregida",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Como se ha confirmado la compatibilidad, se puede cambiar a la versión anterior.",
    "concept": "Comprueba la compatibilidad con los datos y las dependencias antes de aplicar la versión anterior."
  }
}
```
