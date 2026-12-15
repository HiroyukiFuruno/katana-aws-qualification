## fund-iam-111
- locale: zh-CN
- revision: 4
- correct: A,E
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: dc915410798e0b1277814ae98e96df1b4dab93c21d7c6aeae3a13c493b490085
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "始终允许删除所有存储桶中的内容。",
      "explanation": "应将目标和操作限制在必要范围内。"
    },
    {
      "id": "B",
      "text": "确定用于输入和输出的 S3 存储桶及前缀。",
      "explanation": "这会限制目标资源。"
    },
    {
      "id": "C",
      "text": "仅向作业角色授予所需的操作权限。",
      "explanation": "这符合最小权限原则。"
    },
    {
      "id": "D",
      "text": "考虑使用能够使用临时凭证的角色。",
      "explanation": "这可以避免分发长期密钥。"
    },
    {
      "id": "E",
      "text": "将开发人员的个人访问密钥复制到作业配置中。",
      "explanation": "共享个人密钥会损害追踪和撤销能力。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "开发人员仅允许 CSV 导入作业读取 S3 输入存储桶中的 CSV，并将结果写入输出存储桶。请选择两种错误的权限授予方式。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM 最佳实践",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "最小权限与短期凭证",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
