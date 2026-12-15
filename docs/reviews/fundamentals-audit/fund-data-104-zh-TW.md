## fund-data-104
- locale: zh-TW
- revision: 3
- correct: B,C
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 987ea226db59cb1fbffbd0b7d35039c06cfb89aeef3c201eb66f0c735895cb8e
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "檢查執行角色是否分別獲准讀取目標物件以及使用目標 KMS 金鑰解密。",
      "explanation": "取得物件和解密是不同的操作。分別檢查允許和拒絕，可以縮小失敗範圍。"
    },
    {
      "id": "B",
      "text": "只要能按名稱找到 KMS 金鑰，就判斷已獲准解密，不調查解密權限。",
      "explanation": "能夠識別金鑰不能證明角色獲准執行 kms:Decrypt。"
    },
    {
      "id": "C",
      "text": "只檢查執行角色的信任政策；只要 API 能承擔角色，就判斷 S3 讀取也已獲准。",
      "explanation": "信任政策決定哪些主體可以承擔角色。角色能夠被承擔，並不代表 S3 讀取或 KMS 解密權限已獲准。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "訂單 API 的營運人員確認：API 使用執行角色讀取由 SSE-KMS 加密的 S3 物件時回傳 AccessDenied。API 已經承擔了執行角色。對於這次讀取失敗，哪些調查或處理方式是錯誤的？請選擇兩項。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 金鑰政策",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 使用許可",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
