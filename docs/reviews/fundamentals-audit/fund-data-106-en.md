## fund-data-106
- locale: en
- revision: 3
- correct: A,C
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 5e16f17f92c094348ffe9fa026905d4287850d6abcf636c5f95c260720e57344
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "In the execution role's IAM policy, allow kms:Decrypt for the ARN of the relevant KMS key.",
      "explanation": "In addition to permission to retrieve the secret, allow the execution role to decrypt with the relevant key."
    },
    {
      "id": "B",
      "text": "In the execution role's IAM policy, allow kms:* for every KMS key in the account.",
      "explanation": "Only decryption with the specified key is required. Permission for every key and operation exceeds the necessary scope."
    },
    {
      "id": "C",
      "text": "Verify that the key policy for the relevant key enables use through the account's IAM policies.",
      "explanation": "When the key policy supports IAM authorization, the execution role's IAM policy can allow decryption with the relevant key."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "An order application owner enables the execution role to retrieve database credentials from AWS Secrets Manager. The secret is encrypted with a customer managed KMS key in the same account. The secret retrieval is restricted to the secret ARN. Select two required actions when granting decryption permission through an IAM policy.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS KMS key access and permissions",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Least privilege",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
