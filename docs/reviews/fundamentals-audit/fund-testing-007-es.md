## fund-testing-007
- locale: es
- revision: 2
- correct: B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 198ca5c23a3d22b3693f34bdb347d25d99129f42fc72aca7504a33ab5fda3545
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "No implemente en el siguiente entorno los cambios que no cumplan las pruebas obligatorias y los criterios de aprobación.",
      "explanation": "Esta es la función correcta de un quality gate."
    },
    {
      "id": "B",
      "text": "Hacer que el quality gate se apruebe únicamente porque se ejecutaron las pruebas, independientemente de los resultados.",
      "explanation": "Esto es incorrecto. La decisión se basa en los resultados y los umbrales de las pruebas obligatorias, no en si se ejecutaron."
    },
    {
      "id": "C",
      "text": "Un quality gate debe incluir la condición de detención en caso de fallo y la ubicación donde se almacena el registro de auditoría.",
      "explanation": "Este es el diseño correcto para reproducir la detención y la investigación."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "El responsable de la versión decide si se debe implementar en producción basándose en los resultados del entorno de validación. Seleccione una afirmación incorrecta sobre los quality gates.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Definición de quality gates",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
