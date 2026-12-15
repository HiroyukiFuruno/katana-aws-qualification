## fund-iam-101
- locale: pt
- revision: 4
- correct: A
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 1610305f25dd924e2fd3ec25808cb5ad0ef55a4478c334e92886a7b428928466
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 認証主体がrole/applicationでも「誰か」の確認は必要。操作許可や暗号化だけでは認証の代替にならない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Verificar quem é a entidade principal que solicita acesso.",
      "explanation": "A autenticação verifica a entidade principal."
    },
    {
      "id": "B",
      "text": "Autorizar operações em objetos do S3.",
      "explanation": "Autorizar uma operação é uma decisão de autorização."
    },
    {
      "id": "C",
      "text": "Criptografar dados em repouso.",
      "explanation": "A criptografia é um meio de proteger dados."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "Selecione uma explicação correta sobre autenticação para uma entidade principal que solicita uma operação do S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guia do usuário do AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "Autenticação e autorização são questões distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
