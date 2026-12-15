## fund-iam-108
- locale: en
- revision: 4
- correct: B,E
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: ff8fbaf2832cecce85df4ee3d4a7f5cf2da72a293e1d8d479022ace7359c05c0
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
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Grant administrator permissions without checking the target.",
      "explanation": "This hides the cause and creates excessive permissions."
    },
    {
      "id": "B",
      "text": "Check whether the requested action and resource match the Allow.",
      "explanation": "This isolates a target mismatch."
    },
    {
      "id": "C",
      "text": "Delete and recreate S3.",
      "explanation": "This does not investigate the cause of the denial."
    },
    {
      "id": "D",
      "text": "Ignore the Deny if authentication succeeded.",
      "explanation": "An explicit denial still applies even when authentication succeeds."
    },
    {
      "id": "E",
      "text": "Check the explicit denials and conditions in resource-based policies.",
      "explanation": "This checks applicable conditions beyond the Allow."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "S3 read access was denied even though there is an Allow. Select two correct investigations.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM policy evaluation logic",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Consider explicit denials as well as Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
