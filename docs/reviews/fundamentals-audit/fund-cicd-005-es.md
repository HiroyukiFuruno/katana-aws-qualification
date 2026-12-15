## fund-cicd-005
- locale: es
- revision: 4
- correct: B
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 3bd6cc561a84b513c2a3dce042aeb8c83d01201d615db37bd796351967b03bf5
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Hacer innecesarias las pruebas automatizadas y continuar basándose únicamente en la impresión de la persona que aprueba.",
      "explanation": "La aprobación manual no sustituye a las pruebas automatizadas."
    },
    {
      "id": "B",
      "text": "Comprobar el impacto del cambio, la ventana de cambio y el plan de monitorización antes de decidir si se continúa.",
      "explanation": "La aprobación manual puede utilizarse como un punto de decisión responsable antes del despliegue."
    },
    {
      "id": "C",
      "text": "Volver a compilar un artefacto específico para producción después de la aprobación.",
      "explanation": "Este no es el objetivo de la aprobación, porque crea una diferencia con respecto al artefacto probado."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "La persona responsable de la versión despliega una aplicación web probada desde el entorno de validación hasta producción. Seleccione un uso adecuado de la aprobación manual.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "Aprobaciones de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Aprobación antes de producción",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
