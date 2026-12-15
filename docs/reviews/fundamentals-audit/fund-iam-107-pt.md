## fund-iam-107
- locale: pt
- revision: 4
- correct: A,D
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 2fcc3809ff03055de2cb0940ec80b4f6e592a3795bae9817fa01b4f5b7aaf541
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Uma negação explícita aplicável tem precedência sobre Allow.",
      "explanation": "Uma solicitação que contém uma negação explícita é negada."
    },
    {
      "id": "B",
      "text": "Depois de encontrar um Allow, nenhuma outra política é necessária.",
      "explanation": "Deny, os limites de permissões e as condições também são avaliados."
    },
    {
      "id": "C",
      "text": "As políticas não têm relação com os recursos.",
      "explanation": "O recurso é um elemento importante na avaliação do alvo permitido."
    },
    {
      "id": "D",
      "text": "Durante a investigação, identifique o chamador, a operação executada e o recurso de destino.",
      "explanation": "Ao fixar a solicitação, é possível rastrear as políticas aplicáveis."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "Selecione duas afirmações corretas sobre a avaliação de políticas do IAM.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Verifique as negações explícitas além de Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
