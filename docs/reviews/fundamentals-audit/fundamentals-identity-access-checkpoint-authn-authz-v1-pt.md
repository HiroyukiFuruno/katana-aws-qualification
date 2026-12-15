## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: pt
- revision: 2
- correct: C
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 6ad2fc55fe02850e02fc43b23ff82cb04b6844b6261e45c94c255212d49b4d44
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "Depois que um operador faz login na AWS, somente uma operação específica do S3 retorna AccessDenied. Selecione um item para verificar primeiro.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Verifique a entidade principal chamadora, a operação, o recurso de destino e as políticas aplicáveis a eles.",
      "explanation": "Uma operação negada após uma autenticação bem-sucedida exige separar a questão da autorização."
    },
    {
      "id": "A",
      "text": "Alterar a senha repetidamente.",
      "explanation": "Isso não investiga a causa da negação após uma autenticação bem-sucedida."
    },
    {
      "id": "B",
      "text": "Reduzir apenas o TTL do DNS.",
      "explanation": "O DNS não altera a avaliação das permissões do IAM."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Autenticação e autorização são questões distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
