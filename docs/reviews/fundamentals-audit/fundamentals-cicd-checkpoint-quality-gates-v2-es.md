## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: es
- revision: 2
- correct: A
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 47b3fae1ac13312ecc3f7e792a1ca86b6cb60bbdd21b2f62fb89d34bba21d58a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Definir las condiciones para avanzar a la siguiente etapa",
  "prompt": "El responsable de la versión confirmó que las pruebas obligatorias del entorno de validación no cumplían los criterios de aprobación. Seleccione una acción que deba realizarse a continuación.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Detenga la implementación en el siguiente entorno, mantenga la versión estable e investigue la causa.",
      "explanation": "Un quality gate es una condición de detención que impide que los artefactos que no cumplen los requisitos avancen a etapas posteriores."
    },
    {
      "id": "B",
      "text": "Continúe la implementación en producción porque ha llegado la hora programada.",
      "explanation": "Esto ignora las condiciones no cumplidas."
    },
    {
      "id": "C",
      "text": "Reduzca los criterios sin conservar un registro de auditoría.",
      "explanation": "No es una operación reproducible."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "Si no se cumple el quality gate, deténgase e investigue.",
    "concept": "Quality gates"
  }
}
```
