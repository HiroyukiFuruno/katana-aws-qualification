## fund-testing-006
- locale: es
- revision: 2
- correct: A,E
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 4104ee3e3fb4096e968422e7bd8b45f5535e06a4be4e412485108b3ec315393a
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Aislar los datos de prueba y guardar la entrada, el resultado real, el commit y el entorno de validación cuando se produzca un fallo.",
      "explanation": "Esto evita la contaminación de otras ejecuciones y permite investigar las mismas condiciones del fallo."
    },
    {
      "id": "B",
      "text": "Sustituir la autenticación real y el formato de datos de la API de entrega únicamente por mocks de pruebas unitarias.",
      "explanation": "Esto no permite verificar el límite real del servicio, que es el objetivo de una prueba de integración."
    },
    {
      "id": "C",
      "text": "Cada vez que se produzca un fallo, ajustar el valor esperado para que coincida con la respuesta real de la API de entrega.",
      "explanation": "Ajustar el valor esperado al resultado real impide detectar incumplimientos del contrato."
    },
    {
      "id": "D",
      "text": "Usar los datos de prueba compartidos tal como están y omitir la limpieza después de un fallo.",
      "explanation": "Otras ejecuciones pueden cambiar los datos y provocar aprobaciones o fallos accidentales."
    },
    {
      "id": "E",
      "text": "Diseñar la preparación, la ejecución y la limpieza, y comparar el valor esperado en el límite real.",
      "explanation": "Esto mantiene reutilizables el entorno de validación y las pruebas mientras se valida el límite real."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "Un ingeniero de pruebas investiga fallos intermitentes en una prueba de integración que conecta un servicio de pedidos con una API de entrega. Seleccione dos métodos correctos para realizar una investigación y validación reproducibles.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guía de AWS sobre integración continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Reejecución con un límite externo",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
