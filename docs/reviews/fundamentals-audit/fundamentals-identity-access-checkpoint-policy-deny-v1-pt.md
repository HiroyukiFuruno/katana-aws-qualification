## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: pt
- revision: 2
- correct: C,D
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 5c2113c15ac91304b6badd8ba14730ea8b68f383520aeb4d7ec404acd692a2d5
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "Um profissional de operações está investigando por que uma chamada de API da AWS feita por um aplicativo que usa uma função do IAM foi negada. A política anexada à função permite a chamada. Escolha outras duas coisas que devem ser verificadas.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Verificar se há uma negação explícita aplicável à solicitação.",
      "explanation": "Uma negação explícita aplicável tem precedência sobre Allow."
    },
    {
      "id": "D",
      "text": "Verificar a operação finalmente permitida, incluindo políticas baseadas em recursos, condições aplicáveis e limites de permissões.",
      "explanation": "Os vários pontos de controle são avaliados em conjunto."
    },
    {
      "id": "A",
      "text": "Ignorar Deny porque existe Allow.",
      "explanation": "Uma negação explícita não pode ser ignorada."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Verificar Deny explícito além de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
