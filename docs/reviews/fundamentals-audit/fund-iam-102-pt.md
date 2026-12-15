## fund-iam-102
- locale: pt
- revision: 4
- correct: B
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 2e5fc12f273a4bb2b10ad15a5aa3651a5927194e52b0d4eeea6bbeb2782d3606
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Investigar apenas a tela de entrada da senha.",
      "explanation": "Como o login foi bem-sucedido, verifique a avaliação de autorização."
    },
    {
      "id": "B",
      "text": "Verificar a ação solicitada, o recurso de destino e as políticas aplicáveis.",
      "explanation": "Especificar a operação e o destino necessários para a autorização."
    },
    {
      "id": "C",
      "text": "Alterar S3 para EBS.",
      "explanation": "Alterar o serviço não identifica a causa da rejeição."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "Um operador conseguiu fazer login na AWS, mas GetObject para o bucket S3 de destino retorna AccessDenied. Selecione uma etapa para verificar primeiro.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Autenticação e autorização são questões distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
