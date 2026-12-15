## fund-iam-107
- locale: es
- revision: 4
- correct: A,D
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: b1946389739a2093cf4ffacd19b006654b98ffd654af300d547c5b07b4cb222a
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
- condition-change: 条件変更: boundary/SCP/conditionを追加してもexplicit denyはAllowを上書きし、caller/action/resourceを追跡する。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Una denegación explícita aplicable tiene prioridad sobre Allow.",
      "explanation": "Una solicitud con una denegación explícita se deniega."
    },
    {
      "id": "B",
      "text": "Una vez que encuentre un Allow, no se necesitan otras políticas.",
      "explanation": "También se evalúan Deny, los límites de permisos y las condiciones."
    },
    {
      "id": "C",
      "text": "Las políticas no están relacionadas con los recursos.",
      "explanation": "El recurso es un elemento importante de la evaluación del destino permitido."
    },
    {
      "id": "D",
      "text": "Durante la investigación, identifique el autor de la llamada, la operación realizada y el recurso de destino.",
      "explanation": "Fijar la solicitud permite rastrear las políticas aplicables."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "Seleccione dos afirmaciones correctas sobre la evaluación de políticas de IAM.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de evaluación de políticas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Busque denegaciones explícitas además de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
