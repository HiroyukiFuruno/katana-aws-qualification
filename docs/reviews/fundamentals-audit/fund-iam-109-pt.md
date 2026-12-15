## fund-iam-109
- locale: pt
- revision: 4
- correct: A,C
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: c1588f87bf1f3639cc8279150a484d1dbcd9607d32391d6b945a3fd10e4a2d2b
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
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Essa operação GetObject é negada.",
      "explanation": "A negação explícita aplicável tem precedência sobre o Allow."
    },
    {
      "id": "B",
      "text": "Ela sempre terá êxito porque existe um Allow.",
      "explanation": "Não é possível ignorar o Deny."
    },
    {
      "id": "C",
      "text": "Investigar as políticas e as condições que geram o Deny.",
      "explanation": "Isso identifica a responsabilidade e o escopo da negação."
    },
    {
      "id": "D",
      "text": "Refazer a autenticação fará o Deny desaparecer.",
      "explanation": "Refazer a autenticação não altera as políticas."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "Um Allow de GetObject e uma negação explícita são aplicados ao mesmo destino S3. Selecione duas conclusões corretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Considerar as negações explícitas além do Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
