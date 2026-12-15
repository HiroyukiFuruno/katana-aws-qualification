## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: es
- revision: 2
- correct: C
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 497ee8d5a8ca339cb9202b1aedf4e2de32086f1c1824c6f9d176d1a71c255fc0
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: sign-in成功後の別S3操作でも、caller/action/resourceと適用policyを確認し再認証やDNS変更へ逸らさない。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "Después de que un operador inicie sesión en AWS, solo una operación específica de S3 devuelve AccessDenied. Seleccione un elemento que deba comprobarse primero.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Comprobar la entidad principal que realiza la llamada, la operación, el recurso de destino y las políticas que se les aplican.",
      "explanation": "Una operación denegada después de una autenticación correcta requiere aislar el problema de autorización."
    },
    {
      "id": "A",
      "text": "Cambiar la contraseña varias veces.",
      "explanation": "Esto no investiga la causa de la denegación después de una autenticación correcta."
    },
    {
      "id": "B",
      "text": "Reducir únicamente el TTL de DNS.",
      "explanation": "DNS no cambia la evaluación de permisos de IAM."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Lógica de evaluación de políticas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "La autenticación y la autorización son cuestiones distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
