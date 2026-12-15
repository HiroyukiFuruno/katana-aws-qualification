## fund-testing-010
- locale: es
- revision: 2
- correct: C
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 3a9d32262b99135b1b2facabee6219686f7ce7a917d90b699b4c76ffb5984eab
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
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "No guardar el registro del fallo y limitarse a volver a ejecutar todas las pruebas para averiguar la causa.",
      "explanation": "Sin registros ni condiciones de reproducción, resulta más difícil acotar la causa."
    },
    {
      "id": "B",
      "text": "Asegurar que, aunque reaparezca el defecto con la misma entrada, pueda detectarse únicamente mediante la memoria manual.",
      "explanation": "La detección de la recurrencia no puede depender de la memoria humana."
    },
    {
      "id": "C",
      "text": "Añadir a las pruebas obligatorias de CI la entrada y el valor esperado que confirmaron la corrección, y detectar automáticamente la recurrencia en las mismas condiciones.",
      "explanation": "Al añadir la entrada que reprodujo el fallo a las comprobaciones que se ejecutan con cada cambio, es posible detectar el defecto si reaparece."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "Un desarrollador corrigió un defecto que producía un importe de facturación incorrecto para una entrada determinada. Seleccione un objetivo de conservar la entrada mínima que falló y el valor esperado como prueba de regresión.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Informes de pruebas en AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Objetivo de las pruebas de regresión",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
