## fund-testing-012
- locale: es
- revision: 4
- correct: B,C
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: dc91eceba101ad94df4c30b9157bed95f63aac3a656bbb1a0ffac114850d81ae
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Separar los entornos de prueba y, aunque se comparta una base de datos externa, usar registros diferentes para cada prueba.",
      "explanation": "Aunque los entornos de prueba estén separados, las pruebas pueden modificar las mismas filas cuando usan la misma base de datos externa. Separar los datos que utiliza cada prueba evita las interferencias."
    },
    {
      "id": "B",
      "text": "Compartir el mismo registro de dirección de entrega en todas las pruebas y confiar en el orden de ejecución.",
      "explanation": "Esto perjudica la reproducibilidad. Cuando pruebas distintas modifican los mismos datos, pueden producirse aprobaciones o fallos accidentales."
    },
    {
      "id": "C",
      "text": "Omitir la limpieza cuando se produce un fallo y dejar datos intermedios para la siguiente ejecución.",
      "explanation": "Esto perjudica la reproducibilidad. Los datos restantes cambian las condiciones de la siguiente ejecución."
    },
    {
      "id": "D",
      "text": "Incluir la preparación, la ejecución, la limpieza y el informe de resultados en el procedimiento de prueba.",
      "explanation": "Este es el diseño correcto para volver a ejecutar las mismas condiciones y conservar las evidencias de los resultados."
    },
    {
      "id": "E",
      "text": "Guardar las entradas, el entorno de prueba y los registros de los fallos, y utilizarlos para investigar la causa.",
      "explanation": "Esta es la respuesta correcta para conservar las condiciones de reproducción y utilizarlas en la siguiente investigación y en las pruebas de regresión."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "Un responsable de calidad ejecuta en paralelo pruebas de integración y pruebas E2E que escriben en la misma base de datos, diseñándolas para que cada prueba pueda reproducirse por separado cuando falle. Para este requisito, seleccione dos acciones incorrectas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Ejecución de pruebas en paralelo en AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Gestión de efectos secundarios de IT/E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
