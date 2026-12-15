## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: es
- revision: 2
- correct: B
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 6596919592824209fab95eb12d4e2128668c52e7f3be35b16347e3889952a1c6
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Distinguir entre entrega continua y despliegue continuo",
  "prompt": "El equipo de operaciones mantiene los cambios probados en un estado en el que se pueden publicar en cualquier momento y los aplica a producción únicamente cuando la persona responsable los aprueba. Seleccione una opción que coincida con esta política.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Despliegue continuo",
      "explanation": "Este método distribuye automáticamente los cambios hasta producción sin aprobación humana."
    },
    {
      "id": "B",
      "text": "Entrega continua",
      "explanation": "Mantiene los cambios en un estado en el que se pueden publicar en cualquier momento."
    },
    {
      "id": "C",
      "text": "Reconstrucción manual",
      "explanation": "No es una definición de un estado distribuible."
    }
  ],
  "source": {
    "label": "Aprobaciones de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery significa un estado listo para la publicación.",
    "concept": "Entrega continua"
  }
}
```
