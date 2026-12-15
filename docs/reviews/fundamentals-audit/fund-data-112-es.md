## fund-data-112
- locale: es
- revision: 2
- correct: B,C
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 47db153349c66674c8b755560f6c4470f54ef4caaac362543cb02c5bac944c40
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Comprobar que la aplicación puede conectarse utilizando el nuevo valor",
      "explanation": "Esto permite validar el consumidor después de la actualización."
    },
    {
      "id": "B",
      "text": "Mostrar el valor anterior en un registro de incidentes para compararlo",
      "explanation": "El valor anterior también es un secreto y no debe mostrarse."
    },
    {
      "id": "C",
      "text": "Cambiar el rol de ejecución por un rol de administrador",
      "explanation": "No se necesitan permisos excesivos."
    },
    {
      "id": "D",
      "text": "Comprobar que el valor no aparece en los registros ni en las respuestas de error",
      "explanation": "Esto evita filtraciones a través de las vías de visualización."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "La persona responsable de la aplicación de pedidos verifica su comportamiento después de rotar las credenciales de la base de datos en AWS Secrets Manager. Seleccione dos métodos de verificación incorrectos.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Programaciones de rotación de AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Rotación de secretos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
