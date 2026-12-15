## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: en
- revision: 2
- correct: C
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: 6c9faa40bc7c88a5f09ef2588c13281959faa66ccff3962671109b97e9bb23b2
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
- condition-change: 条件変更: sign-in成功後の別S3操作でも、caller/action/resourceと適用policyを確認し再認証やDNS変更へ逸らさない。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "After an operations administrator signs in to AWS, only a specific S3 operation returns AccessDenied. Select one item to check first.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Check the calling principal, operation, target resource, and the policies that apply to them.",
      "explanation": "An operation denial after successful authentication calls for isolating authorization."
    },
    {
      "id": "A",
      "text": "Change the password repeatedly.",
      "explanation": "This does not investigate the cause of the denial after successful authentication."
    },
    {
      "id": "B",
      "text": "Shorten only the DNS TTL.",
      "explanation": "DNS does not change IAM permission evaluation."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "IAM policy evaluation logic",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Authentication and Authorization Are Separate Questions",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
