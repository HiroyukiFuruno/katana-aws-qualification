## fund-testing-008
- locale: es
- revision: 2
- correct: B,D
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 9552d9fe1dbbf629585996e050f88105dbc83f6c8435287afbba3fbaee68ad4b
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Hacer que el quality gate no se supere, detener el despliegue al entorno siguiente y guardar el informe de CodeBuild.",
      "explanation": "Cuando falla una comprobación obligatoria o no se alcanza un umbral, lo correcto es detener las etapas posteriores y conservar las evidencias."
    },
    {
      "id": "B",
      "text": "Reducir el umbral de cobertura solo esta vez para cumplir el calendario de la versión.",
      "explanation": "Esto es incorrecto. Reducir el estándar para adaptarlo al resultado elimina el propósito del quality gate."
    },
    {
      "id": "C",
      "text": "Examinar los informes de pruebas especificados en reports en el archivo buildspec de CodeBuild y confirmar el commit objetivo y el entorno de ejecución.",
      "explanation": "Relacionar los informes con las condiciones de ejecución permite investigar las tasas de fallos y las tendencias de las causas."
    },
    {
      "id": "D",
      "text": "Eliminar el informe fallido y usar únicamente una nueva ejecución como evidencia de éxito.",
      "explanation": "Esto es incorrecto. Al eliminar el informe del fallo, se pierde la base para investigar la causa y validar la nueva ejecución."
    },
    {
      "id": "E",
      "text": "Después de corregir la causa, volver a ejecutar con las mismas condiciones obligatorias.",
      "explanation": "Mantener las condiciones definidas hace reproducible la decisión."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "La persona responsable de la versión detectó en CodeBuild un fallo en una prueba de integración obligatoria y una cobertura insuficiente. Seleccione dos acciones incorrectas antes del despliegue en producción.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Informes de pruebas en AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Gestión de informes de CodeBuild",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
