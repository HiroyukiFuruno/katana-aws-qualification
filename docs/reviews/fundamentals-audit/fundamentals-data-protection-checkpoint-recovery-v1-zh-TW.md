## fundamentals.data-protection.checkpoint.recovery.v1
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 3a0a70fd844c53183923c04b8b2812168f3573ec02afb321226294823fc75c48
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分別驗證備份成功與可還原性",
  "prompt": "資料庫負責人已確認備份建立成功，但尚未確認能否在目標復原時間（RTO）內恢復訂單處理。請選擇下一項要執行的驗證。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "將成功通知作為稽核軌跡，然後結束。",
      "explanation": "這無法證明可還原性。"
    },
    {
      "id": "B",
      "text": "還原到隔離的目的地，並記錄所需時間、完整性與應用程式連線。",
      "explanation": "這樣可以比較目標與實測結果。"
    },
    {
      "id": "C",
      "text": "刪除生產資料並嘗試還原。",
      "explanation": "這不是安全的測試。"
    },
    {
      "id": "D",
      "text": "將 RTO 修改為符合實測結果。",
      "explanation": "必須先進行實測。"
    }
  ],
  "source": {
    "label": "AWS Backup 還原測試",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "這樣可以比較目標與實測結果。",
    "concept": "還原驗證"
  }
}
```
