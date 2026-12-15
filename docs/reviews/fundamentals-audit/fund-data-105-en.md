## fund-data-105
- locale: en
- revision: 4
- correct: A
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 577d01662234748c84ee103374c75e8ebbf2d32dc46adc6c1d177d3114a15900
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
- condition-change: 条件変更: IAM allowを追加してもkey policyが委任しなければDecrypt不可というKMS評価境界は維持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Because the execution role's IAM policy allows it, the current configuration can decrypt using the key.",
      "explanation": "The key policy does not enable authorization through IAM, and there is no direct permission or grant. The IAM policy permission alone cannot decrypt."
    },
    {
      "id": "B",
      "text": "If permissions are managed with IAM policies, enable permission through the account's IAM policies in the key policy.",
      "explanation": "Only when the key policy allows authorization by that account's IAM policies can the role's IAM policy grant permission to use the key."
    },
    {
      "id": "C",
      "text": "If the key policy enables IAM authorization, the execution role is allowed kms:Decrypt with the key, and there is no explicit deny, it can decrypt without issuing a grant.",
      "explanation": "The same-account method of authorizing key operations through IAM is then valid, so no additional grant is required unless another policy denies it."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "An order-processing operator allowed kms:Decrypt with a customer managed KMS key in the same AWS account in the execution role's IAM policy. The key policy does not enable permission through IAM policies, and it does not directly allow the execution role or have a grant. Select one incorrect statement about this state.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS Authorization",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
