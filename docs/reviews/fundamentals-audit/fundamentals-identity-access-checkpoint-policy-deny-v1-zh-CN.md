## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: zh-CN
- revision: 2
- correct: C,D
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 9f49ca5d68bcf3cb0c64888c7262d115dc1f2cee19075c7139a59f044616ed08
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "运维人员正在调查使用 IAM 角色的应用程序调用 AWS API 被拒绝的原因。附加到该角色的策略允许此调用。请选择另外两项需要检查的内容。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "检查请求是否受到显式拒绝的影响。",
      "explanation": "适用的显式拒绝优先于 Allow。"
    },
    {
      "id": "D",
      "text": "确认最终允许执行的操作，包括基于资源的策略、适用条件和权限边界。",
      "explanation": "需要结合多个控制点进行评估。"
    },
    {
      "id": "A",
      "text": "由于存在 Allow，因此忽略 Deny。",
      "explanation": "不能忽略显式拒绝。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "IAM 策略评估逻辑",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "除了 Allow 之外还要检查显式 Deny",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
