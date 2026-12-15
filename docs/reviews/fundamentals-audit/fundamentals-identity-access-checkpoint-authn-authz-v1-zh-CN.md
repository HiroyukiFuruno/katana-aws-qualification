## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 7fb842ad9932d98d6030a3e91c44a1e20bff2d687dc1df554e506324059ac5d1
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "运维人员登录 AWS 后，只有特定的 S3 操作返回 AccessDenied。请选择一项首先要确认的内容。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "确认调用方主体、操作、目标资源，以及适用于这些对象的策略。",
      "explanation": "成功认证后的操作拒绝需要从授权方面进行排查。"
    },
    {
      "id": "A",
      "text": "反复更改密码。",
      "explanation": "这没有调查成功认证后的拒绝原因。"
    },
    {
      "id": "B",
      "text": "仅缩短 DNS TTL。",
      "explanation": "DNS 不会改变 IAM 的权限评估。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "IAM 策略评估逻辑",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "认证与授权是两个不同的问题",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
