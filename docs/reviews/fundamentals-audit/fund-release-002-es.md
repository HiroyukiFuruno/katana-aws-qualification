## fund-release-002
- locale: es
- revision: 2
- correct: C
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: fcf29f639c9a7c3abe9dca4e561951be6051a277f19aa1c4b319d196b73968be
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
      "text": "Puede validar el nuevo entorno antes de cambiar a los usuarios",
      "explanation": "Puede preparar el nuevo entorno mientras mantiene el entorno actual en ejecución."
    },
    {
      "id": "B",
      "text": "Comprobar la capacidad de los dos entornos que se ejecutan simultáneamente",
      "explanation": "Se necesita capacidad suficiente para ejecutar temporalmente ambos entornos."
    },
    {
      "id": "C",
      "text": "Si se devuelve a los usuarios, los cambios en los datos compartidos también se revierten automáticamente",
      "explanation": "La operación de devolver el tráfico no cambia los datos."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "El operador de una API de reservas ejecuta el entorno actual junto con el entorno actualizado y, después de la validación, cambia el tráfico de los usuarios al entorno actualizado. Seleccione una descripción incorrecta de blue/green.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Controladores y estrategias de implementación de Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Cambio entre dos entornos",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
