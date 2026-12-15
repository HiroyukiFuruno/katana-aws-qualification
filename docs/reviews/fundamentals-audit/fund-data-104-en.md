## fund-data-104
- locale: en
- revision: 3
- correct: B,C
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: d4a0502db08689a622fee4e7eecf9295e43a730fc7ec7080e14db805a16bc42f
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html=>https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Check whether the execution role is separately allowed to read the object and decrypt with the relevant KMS key.",
      "explanation": "Object retrieval and decryption are separate operations. Check each permission and denial to narrow down where the failure occurs."
    },
    {
      "id": "B",
      "text": "If the KMS key can be found by name, conclude that decryption is allowed and do not investigate decryption permission.",
      "explanation": "Identifying the key does not show that the role is allowed to perform kms:Decrypt."
    },
    {
      "id": "C",
      "text": "Check only the execution role's trust policy and, if the API can assume the role, conclude that S3 reading is also allowed.",
      "explanation": "A trust policy determines which principals can assume the role. Even when the role can be assumed, permissions for S3 reads and KMS decryption must be checked separately."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "An order API operator confirms that reading an SSE-KMS-encrypted S3 object with the API's execution role returns AccessDenied. The API has already assumed the execution role. Select two incorrect investigation or response actions.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS Access Permissions",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
