## fund-testing-004
- locale: es
- revision: 3
- correct: C,D
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: cb7c066b0ea8dfbbc80f6c649368ae64ead2213c8a342410a183cf3f282e6d51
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrar en cada caso de prueba el producto, la dirección de entrega, la hora del pedido y los gastos de envío esperados.",
      "explanation": "Registrar las entradas, la hora y el valor esperado permite volver a comprobar los gastos de envío con las mismas condiciones del pedido."
    },
    {
      "id": "B",
      "text": "Controlar la hora utilizada durante la prueba e indicar explícitamente la zona horaria.",
      "explanation": "Alinear la hora y la zona horaria permite reproducir las condiciones antes y después del cambio de los gastos de envío."
    },
    {
      "id": "C",
      "text": "Establecer como valor esperado de los gastos de envío el valor devuelto por la API de pedidos en esa ejecución.",
      "explanation": "Así también se incorpora un error de implementación al valor esperado; este debe definirse a partir de la especificación."
    },
    {
      "id": "D",
      "text": "Si falla, registrar solo el día de ejecución y no conservar la hora del pedido ni la zona horaria.",
      "explanation": "Las condiciones no se pueden reproducir."
    },
    {
      "id": "E",
      "text": "Ejecutar el pedido inmediatamente antes e inmediatamente después del cambio como casos de prueba separados.",
      "explanation": "Es más fácil identificar en qué lado del límite se produce el fallo."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "Un tester de un sitio de comercio electrónico valida una modificación de la API de pedidos en la que los gastos de envío cambian a medianoche, hora de Japón. Incluso después de la modificación, quiere reproducir los gastos de envío al pedir el mismo producto a las 23:59:59 y a las 00:00:01 del día siguiente. Elija dos diseños de pruebas incorrectos.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guía de integración continua de AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Pruebas reproducibles",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
