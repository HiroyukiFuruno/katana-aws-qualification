## fund-data-105
- locale: zh-TW
- revision: 4
- correct: A
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 4a4d3d1879fe233b5bad1d1e15ad2b4fa1f5c7ba79355dcb084e743aff8a7856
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "因為執行角色的 IAM 政策已允許，所以目前設定可以使用目標金鑰解密。",
      "explanation": "目標金鑰的金鑰政策未啟用 IAM 授權，也沒有直接授權或 Grant；僅有 IAM 政策允許並不能解密。"
    },
    {
      "id": "B",
      "text": "如果透過 IAM 政策管理授權，應在目標金鑰的金鑰政策中啟用帳戶的 IAM 政策授權。",
      "explanation": "只有金鑰政策允許帳戶使用 IAM 政策授權後，才能使用角色 IAM 政策對目標金鑰的授權。"
    },
    {
      "id": "C",
      "text": "如果金鑰政策啟用了 IAM 授權、執行角色獲准使用目標金鑰執行 kms:Decrypt，且沒有明確拒絕，即使沒有 Grant 也可以解密。",
      "explanation": "在同一帳戶中，可以透過 IAM 授權使用目標金鑰；未被其他政策拒絕時不需要額外新增 Grant。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "訂單處理營運人員已在執行角色的 IAM 政策中允許使用同一 AWS 帳戶的客戶管理 KMS 金鑰執行 kms:Decrypt。目標金鑰的金鑰政策未啟用 IAM 政策授權，也沒有直接允許該執行角色或 Grant。在此狀態下，請選擇一項錯誤的說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 金鑰政策",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 授權",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
