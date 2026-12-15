## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: zh-CN
- revision: 2
- correct: D
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: d44e86f5819b6c7bd61fce2df80e8b96f22dfb6cfa041bcf66a11e60564da4ed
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "运维人员允许在 AWS 上运行的批处理仅在其运行的 3 小时内向 S3 写入。请选择一种符合此要求的权限授予方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "批处理主体承担受信任的角色，并使用临时凭证仅执行所需的 S3 操作。",
      "explanation": "可以将信任条件、权限和持续时间分开管理。"
    },
    {
      "id": "A",
      "text": "向所有开发人员发放永久管理员密钥。",
      "explanation": "这是过度授权且长期有效的共享凭证。"
    },
    {
      "id": "B",
      "text": "将 S3 公开为允许匿名写入。",
      "explanation": "无法限定主体和目标。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS IAM 角色",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "主体与角色承担条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
