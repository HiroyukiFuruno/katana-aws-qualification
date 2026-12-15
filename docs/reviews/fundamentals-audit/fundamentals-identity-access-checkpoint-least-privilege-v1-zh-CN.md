## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: zh-CN
- revision: 2
- correct: D,A
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 40fa4e483143cbbe16b7fd486909246f0efe40598d2f1737f3ca5701d4b2b891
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "开发人员正在限制一个 Lambda 函数的权限。该函数从 S3 的输入前缀读取图片，并将处理结果写入输出前缀。请选择两项适当的策略。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "仅允许所需的前缀和操作",
      "explanation": "将目标资源和操作限制在必要范围内。"
    },
    {
      "id": "A",
      "text": "使用执行角色的临时凭证",
      "explanation": "这样可以避免分发长期密钥。"
    },
    {
      "id": "B",
      "text": "授予所有 AWS 服务的管理权限",
      "explanation": "这是超出需求的过度权限。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "IAM 最佳实践",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "最小权限与短期凭证",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
