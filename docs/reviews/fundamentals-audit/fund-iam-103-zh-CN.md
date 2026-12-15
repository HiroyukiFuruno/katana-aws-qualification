## fund-iam-103
- locale: zh-CN
- revision: 4
- correct: A
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 0683fb309e2fbdc473afb0c49d7fdc9226e28f93d127595431f5afecebb0c197
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: MFA方式をCLI/sessionへ変えても、MFAは認証強化でありS3許可policyを置き換えない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "主体验证得到加强，但 S3 操作的权限仍由策略单独管理。",
      "explanation": "MFA 会加强身份验证，但不会取代授权策略。"
    },
    {
      "id": "B",
      "text": "通过 MFA 后即可读写所有存储桶。",
      "explanation": "身份验证成功并不意味着拥有对所有资源的权限。"
    },
    {
      "id": "C",
      "text": "由于已配置 MFA，因此不再需要基于资源的策略。",
      "explanation": "身份验证和授权分别进行管理。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "您已将控制台登录设置为必须使用 MFA。请选择一项关于 S3 操作权限的正确说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM MFA",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "身份验证和授权是两个不同的问题",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
