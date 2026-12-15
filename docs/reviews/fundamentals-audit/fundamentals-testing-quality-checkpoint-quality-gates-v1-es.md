## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: es
- revision: 3
- correct: A,C
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 8a9394056451094554b6804f1ce5592d704ca6e298ecf7b5564bd6f48244c320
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Usar los resultados de las pruebas como condiciones para pasar al siguiente paso",
  "prompt": "Un responsable de lanzamientos decide si realiza el despliegue en producción mediante puertas de calidad que incluyen comprobaciones de tipos y pruebas de integración obligatorias. Seleccione dos condiciones de detención.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Falla una prueba de integración obligatoria",
      "explanation": "El fallo de una comprobación obligatoria es una condición de detención."
    },
    {
      "id": "B",
      "text": "La redacción de una descripción opcional es ligeramente diferente",
      "explanation": "No es una condición obligatoria indicada explícitamente."
    },
    {
      "id": "C",
      "text": "Falla una comprobación de tipos obligatoria y se guarda el informe",
      "explanation": "Detenerse después de confirmar el fallo y las evidencias."
    },
    {
      "id": "D",
      "text": "Omitir la identificación del artefacto porque todas las pruebas han tenido éxito",
      "explanation": "El éxito de las pruebas y la identidad del artefacto son condiciones distintas."
    }
  ],
  "source": {
    "label": "Informes de pruebas en AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "El fallo de una comprobación obligatoria es una condición de detención. Detenerse después de confirmar el fallo y las evidencias.",
    "concept": "Puertas de calidad obligatorias"
  }
}
```
