## fund-release-009
- locale: es
- revision: 2
- correct: A,D
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 7a82fc21dd1721933a7d5010397de7eaadbc560cc51a4af3ef14f0c327c08d7c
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
      "text": "Comprobar que la creación y la consulta de pedidos reales se realizan correctamente",
      "explanation": "Esto confirma que se han restaurado las operaciones necesarias para el negocio."
    },
    {
      "id": "B",
      "text": "Considerar que la recuperación ha terminado solo porque se ha completado el cambio",
      "explanation": "Es necesario comprobar por separado que el procesamiento se haya restaurado realmente."
    },
    {
      "id": "C",
      "text": "Eliminar todos los pedidos realizados durante el fallo",
      "explanation": "Eliminar pedidos sin determinar si no se han procesado o están duplicados puede provocar la pérdida de pedidos válidos."
    },
    {
      "id": "D",
      "text": "Distinguir los pedidos guardados durante el fallo de los pedidos que deben procesarse de nuevo",
      "explanation": "Esto confirma el alcance del impacto que la reversión del despliegue tiene sobre los datos."
    },
    {
      "id": "E",
      "text": "No comprobar las métricas de monitorización porque se ha restaurado la versión anterior",
      "explanation": "Incluso la versión anterior puede no funcionar correctamente en el entorno actual."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "La API de pedidos, que presentaba una anomalía en el cálculo de los cargos, se revirtió a la versión anterior. Seleccione dos procedimientos que el equipo de operaciones debe usar para confirmar que se ha resuelto el impacto sobre los usuarios.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Reversión y nuevo despliegue con AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Comprobar el servicio después de una reversión",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
