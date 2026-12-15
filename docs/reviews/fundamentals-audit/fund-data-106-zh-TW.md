## fund-data-106
- locale: zh-TW
- revision: 3
- correct: A,C
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 3fa791603d2ae322aca57ab60c03a0089fe22b4095f5182a6ce36c8b9ad0514b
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "在執行角色的 IAM 政策中，允許針對目標 KMS 金鑰 ARN 執行 kms:Decrypt。",
      "explanation": "除了取得秘密的權限外，還要讓執行角色能夠使用目標金鑰解密。"
    },
    {
      "id": "B",
      "text": "在執行角色的 IAM 政策中，允許對帳戶中的所有 KMS 金鑰執行 kms:*。",
      "explanation": "只需要指定金鑰的解密權限；允許所有金鑰和操作超出了必要範圍。"
    },
    {
      "id": "C",
      "text": "確認目標金鑰的金鑰政策已啟用帳戶 IAM 政策的使用授權。",
      "explanation": "如果金鑰政策允許 IAM 授權，就可以透過執行角色的 IAM 政策允許使用目標金鑰解密。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "訂單應用程式的負責人要讓執行角色取得 AWS Secrets Manager 中的資料庫認證資訊。該秘密由同一帳戶的客戶管理 KMS 金鑰加密。在將取得權限限制到該秘密的 ARN，並透過 IAM 政策授予解密權限時，請選擇兩項必要措施。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS KMS 金鑰存取與權限",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "最小權限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
