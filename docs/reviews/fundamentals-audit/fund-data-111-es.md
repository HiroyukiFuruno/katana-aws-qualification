## fund-data-111
- locale: es
- revision: 3
- correct: A
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: dd7c3258ea68039a8bcf0c0f5e0f7c59cc650f152104b162b82a18372a5b93f4
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret名を変えてもGetSecretValueを対象ARNへ限定し全secret許可を避ける。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Permitir secretsmanager:GetSecretValue para la ARN de secret-a.",
      "explanation": "Limita el secreto y la acción a lo necesario."
    },
    {
      "id": "B",
      "text": "Permitir secretsmanager:GetSecretValue para todos los secretos de la cuenta.",
      "explanation": "La acción es correcta, pero el alcance incluye secretos innecesarios."
    },
    {
      "id": "C",
      "text": "Permitir solo secretsmanager:DescribeSecret para la ARN de secret-a.",
      "explanation": "DescribeSecret devuelve metadatos; para el valor se necesita GetSecretValue."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "Una aplicación solo obtiene el valor del secreto secret-a en Secrets Manager. ¿Qué permiso IAM es más adecuado para su rol de ejecución?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Recuperación de secretos de AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Permisos para recuperar secretos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
