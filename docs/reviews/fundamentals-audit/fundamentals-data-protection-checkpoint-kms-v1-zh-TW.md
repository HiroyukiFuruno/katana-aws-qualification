## fundamentals.data-protection.checkpoint.kms.v1
- locale: zh-TW
- revision: 3
- correct: C
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 4183924857421fe5dfd69c3ee82b0de1295fe05710dd2bc8def83f0abeb3faee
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分別確認 KMS 金鑰與存取權限",
  "prompt": "營運人員正在調查：發票應用程式的執行角色無法讀取同一 AWS 帳戶中使用 SSE-KMS 加密的 Amazon S3 物件。為了區分 S3 讀取權限和 AWS KMS 解密權限哪一項不足，應確認什麼？請選擇一項。",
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
      "text": "確認應用程式使用的 KMS 金鑰 ARN，並在能夠識別金鑰後判斷解密也已獲准。",
      "explanation": "ARN 是金鑰識別碼。知道 ARN 並不表示執行角色已獲准解密。"
    },
    {
      "id": "B",
      "text": "在 S3 儲存貯體中允許執行角色讀取，就判斷 AWS KMS 解密權限也已授予。",
      "explanation": "S3 讀取權限和 KMS 金鑰解密權限是分開的。在儲存貯體中允許讀取不會授予 KMS 權限。"
    },
    {
      "id": "C",
      "text": "分別確認執行角色能否對物件執行 s3:GetObject，以及能否使用目標金鑰執行 kms:Decrypt。",
      "explanation": "確認 S3 的允許和拒絕；對 KMS 則確認實際使用的授權路徑，例如金鑰政策直接授權、委派給 IAM 的授權或 Grant。"
    },
    {
      "id": "D",
      "text": "只要 AWS KMS 允許解密，就不確認 S3 物件讀取權限。",
      "explanation": "即使允許解密，如果沒有從 S3 取得物件的權限，也無法讀取物件。"
    }
  ],
  "source": {
    "label": "AWS KMS 金鑰政策",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "這樣可以確認資料與金鑰的授權邊界。",
    "concept": "KMS 許可"
  }
}
```
