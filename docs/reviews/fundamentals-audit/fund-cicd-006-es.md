## fund-cicd-006
- locale: es
- revision: 4
- correct: A,D
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 2748af3e7b26905fdfce64240144dec17c68e4bf0bacd0dc1cd897aee1c5d055
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Este método es la implementación continua y despliega automáticamente los cambios que han superado los quality gates definidos.",
      "explanation": "Un método que implementa automáticamente hasta producción sin aprobación humana es la implementación continua."
    },
    {
      "id": "B",
      "text": "Como es entrega continua, siempre se implementa automáticamente hasta producción sin aprobación humana.",
      "explanation": "La entrega significa que la versión está en un estado listo para publicar; no implica necesariamente una implementación automática en producción."
    },
    {
      "id": "C",
      "text": "Como se eligió la implementación automática, avance a la siguiente etapa sin registrar los fallos del quality gate.",
      "explanation": "Incluso con una implementación automática, se debe detener la siguiente etapa cuando no se cumpla el quality gate."
    },
    {
      "id": "D",
      "text": "Verifique mediante el identificador que el artefacto implementado en producción es el mismo que se probó en el entorno de validación.",
      "explanation": "Independientemente del método de implementación, se pueden rastrear el artefacto probado y el artefacto implementado."
    },
    {
      "id": "E",
      "text": "Vuelva a compilar un artefacto para producción para cada diferencia de entorno y después impleméntelo automáticamente.",
      "explanation": "Volver a compilar crea una diferencia con respecto al artefacto probado."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "El equipo de pagos implementa automáticamente artefactos probados hasta producción, sin aprobación humana. Seleccione dos acciones correctas según el texto.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Elección de un método de implementación",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
