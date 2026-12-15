## fund-data-102
- locale: en
- revision: 2
- correct: A
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 30884176fcb99a739192c6ed50021bc5a8f8fc3f900d5a65f1afdd888faf0b11
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "If you confirm that HTTPS is being used, you can determine that the invoice was stored with the specified KMS key.",
      "explanation": "HTTPS protects communications. You must separately verify the encryption method and key for the object stored in S3."
    },
    {
      "id": "B",
      "text": "Verify that the encryption method for the stored invoice is SSE-KMS and that the key is the one specified by the organization.",
      "explanation": "This verifies whether the stored object meets the data protection requirements."
    },
    {
      "id": "C",
      "text": "Verify that the execution role used by the application for writing has permission to use the target KMS key.",
      "explanation": "In addition to permissions allowing writes to S3, verify the key-use permissions required for SSE-KMS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "A web administrator stores invoices received over HTTPS in S3. The organization requires the stored invoices to use a specified KMS key. Select the one incorrect judgment when verifying this requirement.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Protection at Rest",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
