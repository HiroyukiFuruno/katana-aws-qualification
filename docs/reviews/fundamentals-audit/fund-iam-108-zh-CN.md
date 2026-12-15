## fund-iam-108
- locale: zh-CN
- revision: 4
- correct: B,E
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 7b05cd1a4c69822a784973bd70a125810239a747928c719bceb69f88ccbc50a8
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "不检查目标就授予管理员权限。",
      "explanation": "这会掩盖原因并造成过度授权。"
    },
    {
      "id": "B",
      "text": "确认请求的操作和资源是否与 Allow 匹配。",
      "explanation": "这有助于排查目标不匹配。"
    },
    {
      "id": "C",
      "text": "删除并重新创建 S3。",
      "explanation": "这没有调查拒绝的评估原因。"
    },
    {
      "id": "D",
      "text": "只要通过身份验证就忽略 Deny。",
      "explanation": "即使身份验证成功，显式拒绝仍然适用。"
    },
    {
      "id": "E",
      "text": "检查基于资源的策略中的显式拒绝及其条件。",
      "explanation": "这会检查 Allow 之外的适用条件。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "即使存在 Allow，S3 读取仍被拒绝。请选择两项正确的调查方法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 策略评估逻辑",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "不仅要查看 Allow，还要查看显式拒绝",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
