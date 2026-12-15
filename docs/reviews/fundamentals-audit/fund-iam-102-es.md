## fund-iam-102
- locale: es
- revision: 4
- correct: B
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 9ec53a5f4c8f945bca1fe7e1a7e199d45286e4e7d45167f94f25c09c48a8fa93
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: GetObjectをPutObject、bucketをprefixへ変えても、caller/action/resourceと適用policyの評価を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Examinar únicamente la pantalla de introducción de la contraseña.",
      "explanation": "Como el inicio de sesión se realizó correctamente, hay que comprobar la evaluación de autorización."
    },
    {
      "id": "B",
      "text": "Comprobar la acción solicitada, el recurso de destino y las políticas aplicables.",
      "explanation": "Concretar la operación y el destino necesarios para la autorización."
    },
    {
      "id": "C",
      "text": "Cambiar S3 por EBS.",
      "explanation": "Cambiar el servicio no permite identificar la causa de la denegación."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "Un operador pudo iniciar sesión en AWS, pero GetObject para el bucket de S3 de destino devuelve AccessDenied. Seleccione una etapa que deba comprobarse primero.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de evaluación de políticas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "La autenticación y la autorización son cuestiones distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
