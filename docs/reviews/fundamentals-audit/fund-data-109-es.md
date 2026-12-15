## fund-data-109
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 918cba951b8802062b0732b574c34ec67844b5676be86844c28cb02fa39916af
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
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Medir desde el momento supuesto del fallo hasta poder aceptar pedidos tras cambiar al destino restaurado.",
      "explanation": "El tiempo incluye restauración, cambio de conexión y comprobación del servicio."
    },
    {
      "id": "B",
      "text": "Conectar la aplicación al destino restaurado y comprobar pedidos de prueba y la consulta de pedidos existentes.",
      "explanation": "Verifica las operaciones necesarias para los usuarios desde la aplicación."
    },
    {
      "id": "C",
      "text": "Concluir que el servicio se recuperó si el trabajo de restauración terminó correctamente.",
      "explanation": "El trabajo no confirma la conexión ni el procesamiento de pedidos."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "Un equipo practica el fallo de la base de datos de pedidos. Restaura una copia en otra base y comprueba si puede reanudar el servicio en 30 minutos desde el fallo. Elija dos comprobaciones necesarias.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Pruebas de restauración de AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Copia de seguridad y restauración",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
