## fund-release-008
- locale: es
- revision: 3
- correct: C
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: e8f921cf5ace584d98d2f912c081ca4ef3b36bf266c53245d044e692ce018d80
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
      "text": "Identificar las reservas guardadas por la nueva versión y comprobar qué consultas de usuarios se ven afectadas.",
      "explanation": "También hay que tratar los datos ya escritos, por lo que se debe investigar el alcance del impacto."
    },
    {
      "id": "B",
      "text": "Preparar una versión corregida que pueda leer el formato nuevo y verificar que pueda consultar tanto las reservas existentes como las guardadas por la nueva versión.",
      "explanation": "Permite comprobar una recuperación que conserva los datos antiguos y nuevos."
    },
    {
      "id": "C",
      "text": "Suponer que redirigir el tráfico a la versión anterior cambiará automáticamente el formato de los datos de reservas ya guardados al formato anterior.",
      "explanation": "Cambiar el destino de las solicitudes no modifica los datos ya guardados."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "La persona responsable de operar la API de reservas confirma que la nueva versión guardó algunas reservas en un formato que la versión anterior no puede leer. ¿Qué decisión es incorrecta para recuperar la consulta de reservas sin perder las reservas guardadas? Elija una.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reversión y nuevo despliegue con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Los datos no cambian al hacer una reversión",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
