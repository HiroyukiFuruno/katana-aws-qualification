## fund-iam-106
- locale: es
- revision: 4
- correct: A
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: 1597eea66bc7936a19406f23e6e60ed08abc53cf86ab096ce707a4af078b1259
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: Principalを人からrole/application/AWS serviceへ変えても、principalはアクセス主体を表す。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Una entidad principal solo existe para las personas y no para las aplicaciones que se ejecutan en EC2.",
      "explanation": "Una aplicación también es una entidad principal que envía solicitudes utilizando las credenciales del rol."
    },
    {
      "id": "B",
      "text": "Identifique la entidad principal que realiza la operación antes de conceder permisos.",
      "explanation": "Diseñe la autorización sin dejar ambigua la entidad principal."
    },
    {
      "id": "C",
      "text": "No comparta la misma clave a largo plazo entre personas y aplicaciones.",
      "explanation": "Es necesario separar y realizar un seguimiento de las entidades principales."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "Seleccione una afirmación incorrecta sobre la entidad principal que realiza operaciones en la consola una persona y la entidad principal de una aplicación en EC2.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Entidades principales de AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "Principales y condiciones para asumir roles",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
