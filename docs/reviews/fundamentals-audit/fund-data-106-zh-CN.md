## fund-data-106
- locale: zh-CN
- revision: 3
- correct: A,C
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 1bd10869757d6f14bc6fec79af37796e521aa42a1765a6867a391335ac335444
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "在执行角色的 IAM 策略中，允许针对目标 KMS 密钥 ARN 执行 kms:Decrypt。",
      "explanation": "除了获取密钥的权限外，还要让执行角色能够使用目标密钥解密。"
    },
    {
      "id": "B",
      "text": "在执行角色的 IAM 策略中，允许对账户中的所有 KMS 密钥执行 kms:*。",
      "explanation": "只需要指定密钥的解密权限；允许所有密钥和操作超出了必要范围。"
    },
    {
      "id": "C",
      "text": "确认目标密钥的密钥策略已启用账户 IAM 策略的使用授权。",
      "explanation": "如果密钥策略允许 IAM 授权，就可以通过执行角色的 IAM 策略允许使用目标密钥解密。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "订单应用程序的负责人要让执行角色获取 AWS Secrets Manager 中的数据库凭证。该密钥由同一账户的客户管理 KMS 密钥加密。在将获取权限限制到该密钥的 ARN，并通过 IAM 策略授予解密权限时，请选择两项必要措施。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS KMS 密钥访问和权限",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "最小权限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
