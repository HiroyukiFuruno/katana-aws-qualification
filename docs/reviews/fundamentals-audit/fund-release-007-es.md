## fund-release-007
- locale: es
- revision: 2
- correct: A
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: aad645a8dcec544661b083b14975a329efb11e5a4783265890c1199002bf0dbb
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
      "text": "Volver a desplegar la aplicación anterior al fallo",
      "explanation": "Esta operación restablece la configuración de ejecución anterior."
    },
    {
      "id": "B",
      "text": "Desplegar correcciones manteniendo la versión actual",
      "explanation": "Este es un método para publicar una versión corregida, no una operación para volver a la versión anterior."
    },
    {
      "id": "C",
      "text": "Eliminar los registros de errores",
      "explanation": "La versión de la aplicación no cambia y el fallo no se resuelve."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "La versión actualizada de la API de inventario provocó un fallo. Se ha confirmado que los datos actuales se pueden leer con la versión anterior. Seleccione una operación que constituya una reversión.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Reversión y nuevo despliegue con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Significado de la reversión",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
