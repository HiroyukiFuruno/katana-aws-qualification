## fund-data-110
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 8e0476210fed18addc2667ed31036b2210503c02c4947ac05d904ce1420882c9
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "令牌保存在 Secrets Manager 中，订单应用程序通过执行角色获取它。",
      "explanation": "可以将应用程序代码与秘密信息分离，并通过执行角色控制获取范围。"
    },
    {
      "id": "B",
      "text": "令牌作为明文常量记录在源代码中，并且已经留在仓库的变更历史中。",
      "explanation": "能够查看历史的人可能已经取得令牌。应由发行方使其失效并切换到新令牌；新令牌保存到 Secrets Manager，应用程序通过执行角色获取。"
    },
    {
      "id": "C",
      "text": "记录 API 错误日志时，排除记录令牌本身的字段。",
      "explanation": "在保留故障处理所需记录的同时，可以减少令牌从日志泄露的路径。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "运营人员正在检查使用外部 API 令牌的订单应用程序。为了安全管理令牌，请选择一个应优先修复的位置。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 用户指南",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "存储机密信息",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
