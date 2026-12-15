## fundamentals.data-protection.checkpoint.recovery.v1
- locale: es
- revision: 2
- correct: B
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: c01e542d2d47279b97d6331a7a5af5c56a04cb54450ac10681f205e5289e217a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificar por separado el éxito de la copia de seguridad y la capacidad de restauración",
  "prompt": "Un administrador de bases de datos confirmó que la creación de la copia de seguridad se realizó correctamente. Aún no se ha verificado si el procesamiento de pedidos puede reanudarse dentro del objetivo de tiempo de recuperación (RTO). Elija una verificación que realizar a continuación.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Usar la notificación de éxito como registro de auditoría y finalizar.",
      "explanation": "Esto no demuestra la capacidad de restauración."
    },
    {
      "id": "B",
      "text": "Restaurar en un destino aislado y registrar el tiempo necesario, la integridad y la conectividad de la aplicación.",
      "explanation": "Esto permite comparar el objetivo con el resultado medido."
    },
    {
      "id": "C",
      "text": "Eliminar los datos de producción e intentar una restauración.",
      "explanation": "No es una prueba segura."
    },
    {
      "id": "D",
      "text": "Cambiar el RTO para ajustarlo al resultado medido.",
      "explanation": "Primero es necesario realizar la medición."
    }
  ],
  "source": {
    "label": "Pruebas de restauración de AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "Esto permite comparar el objetivo con el resultado medido.",
    "concept": "Verificación de la restauración"
  }
}
```
