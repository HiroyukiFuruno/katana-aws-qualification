## fund-iam-106
- locale: pt
- revision: 4
- correct: A
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 83c539f292c5210cd36052c161185d0f97e1f976110eaa177528dea147b8ba57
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Uma entidade principal existe apenas para pessoas e não para aplicações executadas no EC2.",
      "explanation": "Uma aplicação também é uma entidade principal que envia solicitações usando as credenciais da função."
    },
    {
      "id": "B",
      "text": "Identifique a entidade principal que executará a operação antes de conceder permissões.",
      "explanation": "Projete a autorização sem deixar a entidade principal ambígua."
    },
    {
      "id": "C",
      "text": "Não compartilhe a mesma chave de longo prazo entre pessoas e aplicações.",
      "explanation": "É necessário separar e rastrear as entidades principais."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "Selecione uma afirmação incorreta sobre as entidades principais que executam operações no console por uma pessoa e por uma aplicação no EC2.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Entidades principais do AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "Condições de entidades principais e de assunção de funções",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
