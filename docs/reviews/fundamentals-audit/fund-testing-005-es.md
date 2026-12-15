## fund-testing-005
- locale: es
- revision: 2
- correct: B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 4ca1c0af573d8dbf58be2f50bbf5669567c90ab6f9e9d5f36412d31e5d9f420d
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Guardar el importe con impuestos después de la ejecución como valor esperado para la siguiente ejecución.",
      "explanation": "Si el valor esperado se crea a partir del resultado real, no se pueden detectar los defectos de cálculo."
    },
    {
      "id": "B",
      "text": "Fijar a partir de la especificación la fecha y hora de aplicación, la tasa impositiva, el importe antes de impuestos y el importe esperado con impuestos.",
      "explanation": "Fijar de antemano las entradas que incluyen la hora y el valor esperado permite volver a ejecutar la prueba en las mismas condiciones."
    },
    {
      "id": "C",
      "text": "Integrar el caso de la fecha y hora límite con los valores normales y comprobar un solo caso.",
      "explanation": "El límite en el que cambia la tasa impositiva debe comprobarse como un caso independiente."
    },
    {
      "id": "D",
      "text": "No registrar la entrada ni el resultado real cuando se produzca un fallo; actualizar solo la hora y volver a ejecutar.",
      "explanation": "Esto hace perder las pruebas necesarias para reproducir las condiciones e investigar la causa."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "Un desarrollador valida cálculos de pedidos que incluyen la fecha y la hora en que cambia la tasa impositiva. Seleccione una forma correcta de hacer reproducible la prueba.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guía de AWS sobre integración continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Prueba de un cambio de la tasa impositiva",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
