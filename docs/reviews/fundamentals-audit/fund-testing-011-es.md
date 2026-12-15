## fund-testing-011
- locale: es
- revision: 3
- correct: D
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 29814e96cfda5a501d9adc1431aad4da08bcae97709f44278a55dd0f6aec229c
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrar la entrada de la solicitud, la respuesta HTTP real, los registros del fallo y el commit afectado.",
      "explanation": "Conserva las condiciones necesarias para aislar y reproducir la causa."
    },
    {
      "id": "B",
      "text": "Reducir la prueba a la mínima que reproduzca el fallo con la misma entrada e investigar en los registros el primer procesamiento que difiera de lo esperado.",
      "explanation": "Permite distinguir los errores posteriores en cadena de la primera anomalía."
    },
    {
      "id": "C",
      "text": "Ejecutar el commit anterior que tuvo éxito y el commit actual con las mismas condiciones, investigar el efecto del cambio y añadir después de corregirlo una prueba de regresión con esas mismas condiciones.",
      "explanation": "Igualar las condiciones facilita investigar el efecto del cambio, y la prueba de regresión comprueba que no reaparezca el mismo fallo."
    },
    {
      "id": "D",
      "text": "Desactivar la prueba que falló antes de investigar la causa para que CI pase correctamente.",
      "explanation": "El fallo dejaría de detectarse y no se podría confirmar el efecto del cambio."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "Un desarrollador de la API de pedidos modificó el procesamiento de finalización del pedido. En la prueba de integración de CI, una solicitud de pedido que en condiciones normales devuelve HTTP 201 devolvió HTTP 500. La misma prueba tuvo éxito en el commit inmediatamente anterior. Elija una medida inadecuada para investigar la causa y evitar que se repita.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guía de AWS sobre integración continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Gestión de las evidencias de fallos",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
