## fund-data-112
- locale: zh-CN
- revision: 2
- correct: B,C
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: adc713b610ab9e9029f0100fbaa9e20bdc008bb1caca4f7a74b6092d606eb3d1
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "确认应用程序可以使用新值进行连接",
      "explanation": "可以验证更新后的使用方。"
    },
    {
      "id": "B",
      "text": "将旧值输出到故障日志中进行比较",
      "explanation": "旧值也是机密信息，不得输出。"
    },
    {
      "id": "C",
      "text": "将执行角色更改为管理员角色",
      "explanation": "不需要过度权限。"
    },
    {
      "id": "D",
      "text": "确认日志或错误响应中没有显示该值",
      "explanation": "可以防止值从显示途径泄露。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "订单应用程序的负责人在 AWS Secrets Manager 中轮换数据库凭证后，确认应用程序的行为。请选择两种不正确的确认方法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Secrets Manager 轮换计划",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "轮换机密信息",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
