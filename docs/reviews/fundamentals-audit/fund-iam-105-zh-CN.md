## fund-iam-105
- locale: zh-CN
- revision: 4
- correct: C
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 7dff4ba85d372584478cc306b81879130c7012e78f0577c27c0dd76cce852b8e
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "将仅具有所需 S3 操作权限的角色关联到 EC2。",
      "explanation": "这会向执行主体授予所需的最小权限。"
    },
    {
      "id": "B",
      "text": "应用程序从角色获取临时凭证并使用它们。",
      "explanation": "这样无需分发长期密钥即可执行 AWS 操作。"
    },
    {
      "id": "C",
      "text": "将长期访问密钥直接写入源代码。",
      "explanation": "由于存在泄露和凭证撤销管理风险，应避免这种做法。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "EC2 上的应用程序将结果写入 S3 存储桶中的特定前缀。请选择一种错误的权限授予方式。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "EC2 的 IAM 角色",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "主体与角色引入条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
