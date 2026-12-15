## fund-data-108
- locale: es
- revision: 2
- correct: B
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 6f0c00f2749ec1c4a1051eaa000bf25597336645a9499acf9ec38a41b55fb31e
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Medir el tiempo de recuperación y compararlo con el RTO",
      "explanation": "Esto permite medir en la práctica el tiempo necesario."
    },
    {
      "id": "B",
      "text": "No comprobar el número de pedidos después de la restauración",
      "explanation": "Esto impide determinar la coherencia."
    },
    {
      "id": "C",
      "text": "Comprobar el punto de recuperación y compararlo con el RPO",
      "explanation": "Esto permite comprobar hasta dónde llegó la recuperación."
    },
    {
      "id": "D",
      "text": "Definir un destino de restauración aislado y probarlo",
      "explanation": "Preparar primero un destino de restauración que no afecte a producción."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "El equipo de operaciones del servicio de pedidos verifica, como preparación ante un fallo, si puede restaurar los datos de pedidos a partir de una copia de seguridad de la base de datos. Existen objetivos para el tiempo de recuperación y la cantidad de datos que se puede perder. Seleccione un procedimiento incorrecto para la verificación.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Pruebas de restauración de AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Objetivos de recuperación",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
