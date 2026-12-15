## fund-data-102
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 786e09a307116093cd054fefce0c7bd447dab7e43a8273fed7357e8ba11aa5fa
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "只要確認正在使用 HTTPS，就可以判斷發票是使用指定的 KMS 金鑰儲存的。",
      "explanation": "HTTPS 保護的是通訊。必須另外確認儲存在 S3 中的物件所使用的加密方式和金鑰。"
    },
    {
      "id": "B",
      "text": "確認已儲存發票的加密方式為 SSE-KMS，且金鑰是組織指定的金鑰。",
      "explanation": "如此即可確認已儲存的物件是否符合資料保護要求。"
    },
    {
      "id": "C",
      "text": "確認應用程式用於寫入的執行角色是否具有使用目標 KMS 金鑰的權限。",
      "explanation": "除了允許寫入 S3 的權限外，還要確認 SSE-KMS 所需的金鑰使用權限。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Web 管理員將透過 HTTPS 接收的發票儲存在 S3 中。組織規定，儲存的發票必須使用指定的 KMS 金鑰。請選出在確認此要求時不正確的一項判斷。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "靜態資料的保護",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
