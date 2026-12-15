## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: es
- revision: 2
- correct: B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 1ba5d444c44eba6f7d9a825b0d7ccacc84e8e96c91d7b88e7d1fdedb3d45c495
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Reproducir los fallos para poder detectar el mismo defecto",
  "prompt": "Un desarrollador confirmó en producción un defecto que calcula incorrectamente el importe de facturación en un valor límite de entrada. Después de corregirlo, seleccione un procedimiento para detectar la recurrencia del mismo defecto.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Eliminar los registros y reescribir todo el código",
      "explanation": "Esto provoca la pérdida de evidencias y de verificabilidad."
    },
    {
      "id": "B",
      "text": "Fijar la entrada mínima y añadir una prueba de regresión después de corregir la causa",
      "explanation": "Puede detectar la recurrencia siguiendo el orden de reproducir, corregir y fijar después mediante una prueba de regresión."
    },
    {
      "id": "C",
      "text": "Informar de que se ha corregido sin añadir una prueba",
      "explanation": "No se puede detectar la recurrencia en las mismas condiciones."
    },
    {
      "id": "D",
      "text": "Simular todos los límites externos",
      "explanation": "Esto oculta los problemas reales de integración."
    }
  ],
  "source": {
    "label": "Guía de AWS sobre integración continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Puede detectar la recurrencia siguiendo el orden de reproducir, corregir y fijar después mediante una prueba de regresión.",
    "concept": "Orden para evitar regresiones"
  }
}
```
