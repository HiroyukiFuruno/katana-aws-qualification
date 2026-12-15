## fundamentals.data-protection.checkpoint.kms.v1
- locale: en
- revision: 3
- correct: C
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 607a7f6ad13ecdd3ce66c9c242edc8284533d3ba5c5d68d0468f67bb5f97b0a5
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: principalやobjectを変えてもs3:GetObject、kms:Decrypt、key policy/IAM/grantを分離する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verify the KMS key and access permissions separately",
  "prompt": "An operator is investigating why an execution role for an invoice application cannot read an Amazon S3 object encrypted with SSE-KMS in the same AWS account. To distinguish whether permission is missing for S3 reading or AWS KMS decryption, what should be verified? Select one.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "kms",
  "sectionId": "kms",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Verify the ARN of the KMS key used by the application and conclude that decryption is also permitted if the key can be identified.",
      "explanation": "An ARN identifies a key. Knowing the ARN does not grant the execution role permission to decrypt."
    },
    {
      "id": "B",
      "text": "Allow the execution role to read in the S3 bucket and conclude that AWS KMS decryption permission is also granted.",
      "explanation": "S3 read permission and permission to decrypt with the KMS key are separate. Allowing reads in the bucket does not grant KMS permission."
    },
    {
      "id": "C",
      "text": "Separately verify whether the execution role can perform s3:GetObject on the object and kms:Decrypt with the relevant key.",
      "explanation": "Check S3 allows and denies, and for KMS check the authorization paths used by the configuration, such as direct key-policy permission, permission delegated to IAM, and grants."
    },
    {
      "id": "D",
      "text": "If AWS KMS decryption is allowed, do not verify S3 object read permission.",
      "explanation": "Even if decryption is allowed, the object cannot be read without permission to retrieve it from S3."
    }
  ],
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "This verifies the authorization boundaries for the data and the key.",
    "concept": "KMS permissions"
  }
}
```
