## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: es
- revision: 2
- correct: C,D
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 25a82b0f5821c0c5d273de5a7ed2a9facef68a19d9a09199de2a81de64c07a18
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
- condition-change: 条件変更: resource policy/condition/boundaryを追加してもeffective evaluationでexplicit denyを確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "Un operador está investigando por qué se denegó una llamada a la API de AWS realizada por una aplicación que utiliza un rol de IAM. La política asociada al rol permite la llamada. Elija otras dos cosas que se deben comprobar.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Comprobar si se aplica una denegación explícita a la solicitud.",
      "explanation": "Una denegación explícita aplicable tiene prioridad sobre Allow."
    },
    {
      "id": "D",
      "text": "Comprobar la operación permitida en última instancia, incluidas las políticas basadas en recursos, las condiciones aplicables y los límites de permisos.",
      "explanation": "Los distintos puntos de control se evalúan conjuntamente."
    },
    {
      "id": "A",
      "text": "Ignorar Deny porque existe Allow.",
      "explanation": "No se puede ignorar una denegación explícita."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Lógica de evaluación de políticas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Comprobar el Deny explícito además de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
