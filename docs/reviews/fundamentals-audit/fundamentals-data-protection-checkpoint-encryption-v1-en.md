## fundamentals.data-protection.checkpoint.encryption.v1
- locale: en
- revision: 3
- correct: A
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: a79000d67563a05c63f46bb71f5a2e7a1712595f6da504a43f23abab49cef0a2
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Protect data in transit and at rest separately",
  "prompt": "A developer of an order system stores invoices sent by users from a browser to the order API from the order API in Amazon S3. The organization requires HTTPS on both segments, from the browser to the API and from the API to S3, and requires SSE-KMS with a specified KMS key for objects stored in S3. Select one way to verify both requirements.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Verify that HTTPS was actually used on both segments, and verify that SSE-KMS and the specified KMS key were applied to the S3 object.",
      "explanation": "Verify encryption in transit on the two segments, and verify encryption at rest using the S3 object's method and key."
    },
    {
      "id": "B",
      "text": "Verify HTTPS from the browser to the order API and verify that the specified KMS key was applied to the S3 object.",
      "explanation": "This does not verify whether communication from the order API to S3 uses HTTPS. Encrypting the object in S3 does not encrypt the preceding communication."
    },
    {
      "id": "C",
      "text": "Verify HTTPS on both segments and conclude that it is sufficient if the object is protected by S3 default encryption.",
      "explanation": "S3 default encryption uses SSE-S3; its settings do not show that the specified KMS key was applied."
    },
    {
      "id": "D",
      "text": "Verify HTTPS on both segments and that the S3 object is encrypted with SSE-KMS, but do not check which key was used.",
      "explanation": "Even with SSE-KMS, verify that the key actually used is the key specified by the organization."
    }
  ],
  "source": {
    "label": "Amazon S3 default encryption",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "Communication and storage are separate boundaries.",
    "concept": "Data in transit and at rest"
  }
}
```
