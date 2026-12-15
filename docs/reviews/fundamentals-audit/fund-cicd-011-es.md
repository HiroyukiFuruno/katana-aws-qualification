## fund-cicd-011
- locale: es
- revision: 4
- correct: A
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 37f558275eb3104baf66f96aad3cb4761afe6e3ae00bcecbce05478e92582afc
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Dar prioridad al horario previsto, desplegar en producción e investigar la causa después.",
      "explanation": "Esto es incorrecto. Cuando no se cumple la puerta de calidad, se debe detener el despliegue al entorno siguiente para no ampliar el impacto."
    },
    {
      "id": "B",
      "text": "Detener el despliegue al entorno siguiente, mantener la versión estable e investigar la causa del fallo.",
      "explanation": "Cuando no se cumplen los criterios, no se debe avanzar a las etapas posteriores; hay que conservar la versión estable y las evidencias de las pruebas."
    },
    {
      "id": "C",
      "text": "Mantener sin cambios las condiciones definidas y volver a ejecutar las mismas pruebas después de realizar la corrección.",
      "explanation": "La respuesta correcta es corregir la causa y comprobarla después con las mismas condiciones de la puerta de calidad."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "Una prueba obligatoria falló en el entorno de prueba y la tasa de errores también superó el umbral de la puerta de calidad. Seleccione la única acción incorrecta para el responsable de la versión.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Etapas de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Cuando el entorno de prueba no cumple los criterios de aprobación",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
