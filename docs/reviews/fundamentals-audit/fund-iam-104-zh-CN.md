## fund-iam-104
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: a3afcf5be507c1a8f863d7cc366887e7f3f58a88b69dfdd0219fa5fcea0eae52
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "它是一种 IAM 身份，可向承担该角色的主体授予权限。",
      "explanation": "权限策略会附加到角色。"
    },
    {
      "id": "B",
      "text": "它始终具有长期密码和长期访问密钥。",
      "explanation": "承担角色时通常使用 STS 临时凭证。"
    },
    {
      "id": "C",
      "text": "EC2 等 AWS 服务可以承担该角色。",
      "explanation": "可以配置信任某项服务的角色。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "请选择一项关于 IAM 角色的错误说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM 角色",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "主体和角色承担条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
