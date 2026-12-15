## fundamentals.data-protection.checkpoint.encryption.v1
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 6b1e9c5de6191bf8f4177bb5d3db515dc85f421611296e969f09658a68fb2290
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分別保護傳輸中與靜態資料",
  "prompt": "訂單系統的開發人員將使用者從瀏覽器傳送到訂單 API 的發票，由訂單 API 儲存到 Amazon S3。組織要求瀏覽器到 API、API 到 S3 兩個區間都使用 HTTPS，並要求儲存到 S3 的物件使用指定 KMS 金鑰的 SSE-KMS。請選擇一種同時驗證這兩項要求的方法。",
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
      "text": "確認兩個區間實際使用 HTTPS，並確認 S3 物件已套用 SSE-KMS 和指定的 KMS 金鑰。",
      "explanation": "通訊加密要分別確認兩個區間，靜態加密要確認 S3 物件的方式和金鑰。"
    },
    {
      "id": "B",
      "text": "確認瀏覽器到 API 的 HTTPS 以及 S3 物件已套用指定的 KMS 金鑰。",
      "explanation": "沒有確認 API 到 S3 的通訊是否使用 HTTPS。即使物件加密儲存，也不能說明之前的通訊已加密。"
    },
    {
      "id": "C",
      "text": "確認兩個區間的 HTTPS，並判斷只要物件受到 S3 預設加密保護就足夠。",
      "explanation": "S3 預設使用的 SSE-S3 設定不能證明使用了組織指定的 KMS 金鑰。"
    },
    {
      "id": "D",
      "text": "確認兩個區間的 HTTPS 和 S3 物件使用 SSE-KMS 加密，但不檢查實際使用的金鑰。",
      "explanation": "即使使用 SSE-KMS，也必須確認實際使用的是組織指定的金鑰。"
    }
  ],
  "source": {
    "label": "Amazon S3 預設加密",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "通訊和儲存是不同的邊界。",
    "concept": "傳輸中與靜態資料"
  }
}
```
