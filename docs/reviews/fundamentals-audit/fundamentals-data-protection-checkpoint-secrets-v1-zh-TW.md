## fundamentals.data-protection.checkpoint.secrets.v1
- locale: zh-TW
- revision: 2
- correct: D
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 96feee2310d3040580fb2dd9c89ce840d18b658d05393b53d32a6ed6070d7bd2
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分離秘密資訊的儲存、取得與顯示",
  "prompt": "一名操作管理員在原始程式碼和錯誤日誌中發現了訂單應用程式使用的外部 API 權杖。請選擇一項改善秘密資訊管理的措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "向所有人公開日誌以進行監控",
      "explanation": "這會擴大洩漏範圍。"
    },
    {
      "id": "B",
      "text": "將其移到另一個原始程式檔案",
      "explanation": "明文問題仍然存在。"
    },
    {
      "id": "C",
      "text": "將執行角色設為管理員",
      "explanation": "這無法解決儲存與顯示問題。"
    },
    {
      "id": "D",
      "text": "將其移至 Secrets Manager，限制取得主體，並從日誌中移除該值",
      "explanation": "這樣可以分離儲存、取得與顯示。"
    }
  ],
  "source": {
    "label": "AWS Secrets Manager 使用者指南",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "這樣可以分離儲存、取得與顯示。",
    "concept": "秘密資訊"
  }
}
```
