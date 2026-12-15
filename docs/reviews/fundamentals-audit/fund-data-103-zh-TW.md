## fund-data-103
- locale: zh-TW
- revision: 3
- correct: A,C
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 35b6afe72c925061a4d7a3597446a6d08b61f06edc73103e3674aa2c08a57933
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: browser/API/S3の経路を変えても各TLS区間とSSE-KMS/key指定を別々に確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "確認瀏覽器與 API 之間以及 API 與 S3 之間都使用 TLS。",
      "explanation": "確認使用者到 API 以及 API 到 S3 的兩個區間，才能驗證傳輸中的保護。"
    },
    {
      "id": "B",
      "text": "如果 API 成功寫入 S3，就判斷該通訊使用了 TLS。",
      "explanation": "寫入是否成功不能說明實際使用的通訊加密方式。"
    },
    {
      "id": "C",
      "text": "確認儲存的 S3 物件使用 SSE-KMS 加密，並確認使用了指定的 KMS 金鑰。",
      "explanation": "靜態儲存要求同時確認套用的加密方式和金鑰。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "訂單系統的安全人員正在驗證：從瀏覽器傳送到訂單 API 的地址，直到由訂單 API 儲存到 S3 之前的保護。組織要求加密傳輸，並要求 S3 靜態儲存時使用指定的 KMS 金鑰。請選擇需要確認的兩項。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 資料保護",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "整理保護邊界",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
