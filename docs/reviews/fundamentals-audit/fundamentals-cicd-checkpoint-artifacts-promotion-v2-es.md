## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: es
- revision: 2
- correct: C
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 4b7cbdb83c15753b84239f8d54c1f66d83694c051828a36f698acf80496b658b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Entregar directamente en producción los artefactos validados",
  "prompt": "El responsable de la versión implementa en producción el artefacto de distribución de una API de pedidos que superó las pruebas en el entorno de validación. Seleccione una forma de usar el artefacto validado en producción.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Volver a compilar en producción",
      "explanation": "Esto puede generar diferencias con respecto al artefacto probado."
    },
    {
      "id": "B",
      "text": "Consultar solo la etiqueta “latest”",
      "explanation": "No se puede fijar el artefacto real."
    },
    {
      "id": "C",
      "text": "Distribuir al siguiente entorno el artefacto con el mismo resumen o versión",
      "explanation": "Así, el artefacto probado y el artefacto distribuido pueden ser el mismo."
    }
  ],
  "source": {
    "label": "Artefactos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Promover el mismo artefacto entre entornos.",
    "concept": "Promoción"
  }
}
```
