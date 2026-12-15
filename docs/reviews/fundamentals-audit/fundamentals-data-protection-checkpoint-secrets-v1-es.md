## fundamentals.data-protection.checkpoint.secrets.v1
- locale: es
- revision: 2
- correct: D
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: b363807ee68f451cfd30607593e9824f26c1695f0bc8dc96334de4f78b9e2913
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Separar el almacenamiento, la recuperación y la visualización de secretos",
  "prompt": "Un administrador de operaciones encontró en el código fuente y en los registros de errores un token de una API externa utilizada por una aplicación de pedidos. Elija una medida para mejorar la administración de secretos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Hacer públicos los registros para que todos los supervisen",
      "explanation": "Esto amplía el alcance de la filtración."
    },
    {
      "id": "B",
      "text": "Moverlo a otro archivo de código fuente",
      "explanation": "El problema del texto sin formato permanece."
    },
    {
      "id": "C",
      "text": "Convertir el rol de ejecución en un rol de administrador",
      "explanation": "Esto no resuelve los problemas de almacenamiento y visualización."
    },
    {
      "id": "D",
      "text": "Moverlo a Secrets Manager, restringir las entidades principales que pueden recuperarlo y eliminar el valor de los registros",
      "explanation": "Esto separa el almacenamiento, la recuperación y la visualización."
    }
  ],
  "source": {
    "label": "Guía del usuario de AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "Esto separa el almacenamiento, la recuperación y la visualización.",
    "concept": "Secretos"
  }
}
```
