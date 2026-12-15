## fund-cicd-012
- locale: es
- revision: 5
- correct: B,D
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 58063a0ad9d1055423acbeb80b35aa407b1409868b9dd015202a5aca05468e3f
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Distribuir los mismos artefactos validados en una parte de producción y ampliar el alcance de la versión solo cuando se cumplan los criterios predefinidos.",
      "explanation": "Usar los mismos artefactos mantiene la coherencia con la validación. Limitar el alcance de la versión reduce la probabilidad de que un incidente se propague."
    },
    {
      "id": "B",
      "text": "Para publicar según lo previsto, aumentar el límite superior de la tasa de errores aceptable después de superar los criterios.",
      "explanation": "Aumentar el límite superior de la tasa de errores aceptable después de superarlo relaja a posteriori los criterios de detención predefinidos y puede ampliar el impacto en los usuarios."
    },
    {
      "id": "C",
      "text": "Registrar de antemano los criterios de aprobación, la persona responsable cuando se produzca un fallo, la ubicación de almacenamiento de los registros y el procedimiento para volver a ejecutar.",
      "explanation": "Las decisiones de detener y volver a ejecutar pueden seguir el mismo procedimiento aunque cambie la persona responsable."
    },
    {
      "id": "D",
      "text": "Eliminar los registros de las pruebas fallidas y los artefactos de la versión que funcionaba correctamente antes de volver a distribuirlos.",
      "explanation": "Esto hace que se pierdan los registros necesarios para investigar la causa y los artefactos que podrían utilizarse para la reversión."
    },
    {
      "id": "E",
      "text": "Si no se cumplen los criterios, detener la ampliación del alcance de la versión, corregir la causa y volver a probar en las mismas condiciones.",
      "explanation": "Los resultados se pueden comprobar con los mismos criterios, lo que permite decidir si se debe continuar de nuevo."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "El personal de operaciones implementa nuevos artefactos de compilación en una parte de producción y amplía el alcance de la versión mientras utiliza los mismos artefactos probados para limitar el impacto. Seleccione dos enfoques incorrectos para este método de implementación.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuraciones de implementación de AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Operación de una promoción gradual",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
