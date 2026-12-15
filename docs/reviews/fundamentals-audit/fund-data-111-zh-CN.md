## fund-data-111
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 5dc886fdba58225f84e7e189d990e0272f8318b797a085e8676dfcf2483bb773
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret名を変えてもGetSecretValueを対象ARNへ限定し全secret許可を避ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "将资源限定为 secret-a 的 ARN，并允许 secretsmanager:GetSecretValue。",
      "explanation": "可以将权限限定为所需的密钥和获取值这一操作。"
    },
    {
      "id": "B",
      "text": "允许对账户中的所有密钥执行 secretsmanager:GetSecretValue。",
      "explanation": "操作是正确的，但还允许访问 secret-a 之外的密钥，范围过大。"
    },
    {
      "id": "C",
      "text": "将资源限定为 secret-a 的 ARN，并只允许 secretsmanager:DescribeSecret。",
      "explanation": "DescribeSecret 只能取得密钥元数据；获取值需要 secretsmanager:GetSecretValue。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "订单应用程序的开发人员要为执行角色添加 AWS Secrets Manager 权限。应用程序在 Secrets Manager 中只需要获取密钥 secret-a 的值。请选择 IAM 策略中最合适的一项权限。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 获取机密信息",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "获取机密信息的权限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
