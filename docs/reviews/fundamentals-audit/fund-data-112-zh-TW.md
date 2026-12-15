## fund-data-112
- locale: zh-TW
- revision: 2
- correct: B,C
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 66fadb5942b8ec102d719763c00835758a121b816735d3d9764485dc3f3fd85e
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "確認應用程式可以使用新值進行連線",
      "explanation": "可以驗證更新後的使用端。"
    },
    {
      "id": "B",
      "text": "將舊值輸出到故障日誌中進行比較",
      "explanation": "舊值也是機密資訊，不得輸出。"
    },
    {
      "id": "C",
      "text": "將執行角色變更為管理員角色",
      "explanation": "不需要過度權限。"
    },
    {
      "id": "D",
      "text": "確認日誌或錯誤回應中沒有顯示該值",
      "explanation": "可以防止值從顯示途徑外洩。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "訂單應用程式的負責人在 AWS Secrets Manager 中輪換資料庫憑證後，確認應用程式的行為。請選出兩種不正確的確認方法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Secrets Manager 輪換排程",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "輪換機密資訊",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
