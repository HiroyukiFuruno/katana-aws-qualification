## fund-cicd-010
- locale: es
- revision: 4
- correct: B
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: f0918ee88671f23672edced93be041df5b8fd59532bbb77b79f83c8d8ef4ea65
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
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Es un punto de detención que permite avanzar a la etapa siguiente solo porque se ejecutó la prueba, independientemente del resultado.",
      "explanation": "Una puerta de calidad evalúa si el resultado cumple las condiciones definidas, no simplemente si se ejecutó la prueba."
    },
    {
      "id": "B",
      "text": "Es un punto de detención que impide desplegar en el entorno siguiente los artefactos que no cumplen las pruebas y los criterios de aprobación definidos.",
      "explanation": "Esta es la función correcta de una puerta de calidad."
    },
    {
      "id": "C",
      "text": "Es un mecanismo que reduce el umbral en ese momento cuando no se cumplen los requisitos para respetar el horario previsto.",
      "explanation": "Reducir las condiciones sin justificación cuando no se cumplen los requisitos hace que la puerta de calidad pierda su sentido."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "El responsable de la versión decide si se debe desplegar en producción basándose en los resultados del entorno de prueba. Seleccione una descripción correcta de una puerta de calidad.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Etapas de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Condiciones de detención de la puerta de calidad",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
