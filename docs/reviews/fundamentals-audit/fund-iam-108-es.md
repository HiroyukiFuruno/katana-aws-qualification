## fund-iam-108
- locale: es
- revision: 4
- correct: B,E
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: d14df09b5ba1ed8d6f34a7d7722d770323a602650f07160bb6c4f2ab46c43887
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
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Conceder permisos de administrador sin comprobar el objetivo.",
      "explanation": "Esto oculta la causa y crea permisos excesivos."
    },
    {
      "id": "B",
      "text": "Comprobar si la acción solicitada y el recurso coinciden con el Allow.",
      "explanation": "Esto permite aislar una discrepancia del objetivo."
    },
    {
      "id": "C",
      "text": "Eliminar y volver a crear S3.",
      "explanation": "Esto no investiga la causa de la evaluación de la denegación."
    },
    {
      "id": "D",
      "text": "Ignorar el Deny si la autenticación tuvo éxito.",
      "explanation": "Una denegación explícita se aplica aunque la autenticación tenga éxito."
    },
    {
      "id": "E",
      "text": "Comprobar las denegaciones explícitas y las condiciones de las políticas basadas en recursos.",
      "explanation": "Esto comprueba las condiciones aplicables además del Allow."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "La lectura de S3 se denegó aunque existe un Allow. Seleccione dos investigaciones correctas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de evaluación de políticas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Considerar las denegaciones explícitas además del Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
