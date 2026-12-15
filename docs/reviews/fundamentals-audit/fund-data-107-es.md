## fund-data-107
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 9bc898ef0c330bb47a30300ed5c533e5d02a1dd679522ff4f677a879f1fd7337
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
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Guardar la notificación de éxito y finalizar.",
      "explanation": "La creación correcta por sí sola no demuestra la capacidad de uso."
    },
    {
      "id": "B",
      "text": "Restaurar incondicionalmente sobrescribiendo la base de datos de producción.",
      "explanation": "No es un procedimiento de prueba seguro."
    },
    {
      "id": "C",
      "text": "Restaurar en un destino aislado y verificar la integridad y la conectividad de la aplicación.",
      "explanation": "Puede verificarse mediante una restauración real y una comprobación de la capacidad de uso."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "El trabajo de AWS Backup se completó correctamente. Seleccione dos pasos siguientes incorrectos para verificar la capacidad de recuperación.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Pruebas de restauración de AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Prueba de restauración",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
