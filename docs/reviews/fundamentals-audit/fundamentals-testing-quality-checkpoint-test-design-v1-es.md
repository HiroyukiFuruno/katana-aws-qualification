## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: es
- revision: 3
- correct: A,B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: cbea89277ee0c5d72ae7e32d2a79d4f70a29937a501dfda64c1c69678785332a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Definir las entradas, las premisas y los valores esperados para poder reproducir la prueba",
  "prompt": "Un desarrollador prueba mediante regresión un cálculo en el que la tasa impositiva cambia según la fecha de vigencia. Seleccione dos combinaciones que mejoren la reproducibilidad.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Fijar la fecha de vigencia, la tasa impositiva, el importe y el valor esperado",
      "explanation": "Puede volver a ejecutarse en las mismas condiciones."
    },
    {
      "id": "B",
      "text": "Fijar la tabla de correspondencias entre la tasa impositiva y el valor esperado para cada fecha y hora",
      "explanation": "Puede reproducir las ramas que dependen de la hora."
    },
    {
      "id": "C",
      "text": "Generar el valor esperado a partir del resultado de la ejecución",
      "explanation": "No se pueden detectar errores."
    },
    {
      "id": "D",
      "text": "No guardar las entradas ni los valores esperados cuando se produzca un error",
      "explanation": "Se pierde la información necesaria para reproducir el problema."
    }
  ],
  "source": {
    "label": "Guía de AWS sobre integración continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Puede volver a ejecutarse en las mismas condiciones. Puede reproducir las ramas que dependen de la hora.",
    "concept": "Entradas reproducibles"
  }
}
```
