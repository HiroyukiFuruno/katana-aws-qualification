## fund-iam-104
- locale: pt
- revision: 4
- correct: B
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 3f21a70e9a520fcec22b6477e54e9e2fd6ebcd679024283e6fb43fae9781a5dd
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "É uma identidade do IAM que concede permissões à entidade principal que a assume.",
      "explanation": "As políticas de permissões são associadas às funções."
    },
    {
      "id": "B",
      "text": "Ela sempre possui uma senha de longo prazo e uma chave de acesso de longo prazo.",
      "explanation": "A assunção de uma função normalmente usa credenciais temporárias do STS."
    },
    {
      "id": "C",
      "text": "Serviços da AWS, como o EC2, podem assumir a função.",
      "explanation": "É possível configurar uma função que confia em um serviço."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "Selecione uma afirmação incorreta sobre funções do IAM.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Funções do AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "Entidade principal e condições de assunção de função",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
