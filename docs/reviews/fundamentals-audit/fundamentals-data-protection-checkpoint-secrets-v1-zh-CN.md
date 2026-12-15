## fundamentals.data-protection.checkpoint.secrets.v1
- locale: zh-CN
- revision: 2
- correct: D
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 9ad256500b695bbfce1c6574e351fa4aded4f21f1b51aec6964f48f43a684d5b
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分离秘密信息的存储、获取和显示",
  "prompt": "一名运维管理员在源代码和错误日志中发现了订单应用程序使用的外部 API 令牌。请选择一项改进秘密信息管理的措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "向所有人公开日志以进行监控",
      "explanation": "这会扩大泄露范围。"
    },
    {
      "id": "B",
      "text": "将其移到另一个源文件",
      "explanation": "明文问题仍然存在。"
    },
    {
      "id": "C",
      "text": "将执行角色设为管理员",
      "explanation": "这无法解决存储和显示问题。"
    },
    {
      "id": "D",
      "text": "将其移至 Secrets Manager，限制获取主体，并从日志中删除该值",
      "explanation": "这样可以分离存储、获取和显示。"
    }
  ],
  "source": {
    "label": "AWS Secrets Manager 用户指南",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "这样可以分离存储、获取和显示。",
    "concept": "秘密信息"
  }
}
```
