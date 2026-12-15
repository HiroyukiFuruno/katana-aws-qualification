## fund-iam-109
- locale: es
- revision: 4
- correct: A,C
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 99e5cf6c3989919bafa58eccea8b3fe4f50ad63d3bd8989896c392d3e4c80ce7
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
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "La operación GetObject se deniega.",
      "explanation": "La denegación explícita aplicable tiene prioridad sobre el Allow."
    },
    {
      "id": "B",
      "text": "Siempre tendrá éxito porque existe un Allow.",
      "explanation": "No se puede ignorar el Deny."
    },
    {
      "id": "C",
      "text": "Investigar las políticas y condiciones que generan el Deny.",
      "explanation": "Esto identifica la responsabilidad y el alcance de la denegación."
    },
    {
      "id": "D",
      "text": "Repetir la autenticación hará desaparecer el Deny.",
      "explanation": "Repetir la autenticación no cambia las políticas."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "Se aplican un Allow de GetObject y una denegación explícita al mismo objetivo de S3. Seleccione dos conclusiones correctas.",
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
