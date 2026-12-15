## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: ja
- revision: 2
- correct: C,D
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: a357b538a6b6852da14ea4915f91d938ff19930a50a7744fc3b471713826859b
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "運用担当者が、IAM ロールを使うアプリケーションの AWS API 呼び出しが拒否された原因を調べています。ロールに付いたポリシーでは、その呼び出しを許可しています。別に確認すべきものを2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "要求に適用される明示的な拒否がないか確認する",
      "explanation": "適用される明示的な拒否はAllowより優先されます。"
    },
    {
      "id": "D",
      "text": "リソースベースのポリシー、適用条件、権限の上限も含め、最終的に許可される操作を確認する。",
      "explanation": "複数の制御点を合わせて評価します。"
    },
    {
      "id": "A",
      "text": "AllowがあるのでDenyは無視する",
      "explanation": "明示的な拒否を無視できません。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "IAM policy evaluation logic",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Allowだけでなく明示Denyを見る",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
