## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: en
- revision: 2
- correct: C,D
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: 1251f3dc9361565ce74fceb1ac3646b95a4e85cdd2a6eeb5f82b8edbf2c37354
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
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "An operations engineer is investigating why an AWS API call from an application using an IAM role was denied. The policy attached to the role allows the call. Choose two other things to check.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "Check whether an explicit deny applies to the request.",
      "explanation": "An applicable explicit deny takes precedence over Allow."
    },
    {
      "id": "D",
      "text": "Check the ultimately permitted operation, including resource-based policies, applicable conditions, and permissions boundaries.",
      "explanation": "The controls are evaluated together."
    },
    {
      "id": "A",
      "text": "Ignore Deny because Allow is present.",
      "explanation": "An explicit deny cannot be ignored."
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
  "title": "Check explicit Deny as well as Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
