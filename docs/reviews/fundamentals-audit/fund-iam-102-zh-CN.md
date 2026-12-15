## fund-iam-102
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 934c4eb7760d8051954c533e7b5e3a3ab981b1e6f79a62d4ec4221973a16044e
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
- condition-change: 条件変更: GetObjectをPutObject、bucketをprefixへ変えても、caller/action/resourceと適用policyの評価を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "只检查密码输入界面。",
      "explanation": "由于登录已成功，因此应检查授权评估。"
    },
    {
      "id": "B",
      "text": "检查请求的操作、目标资源和适用的策略。",
      "explanation": "明确授权所需的操作和目标。"
    },
    {
      "id": "C",
      "text": "将 S3 更改为 EBS。",
      "explanation": "更改服务无法确定拒绝的原因。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "一名运维人员已成功登录 AWS，但针对目标 S3 存储桶的 GetObject 返回 AccessDenied。请选择首先要检查的一个阶段。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 策略评估逻辑",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "身份验证和授权是两个不同的问题",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
