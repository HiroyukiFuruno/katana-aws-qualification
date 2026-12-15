## fund-data-109
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: 970aa5f2982aac6257161aa046a6fc01db1372f50bc751f7f6659cbd2dcf654d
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "從假定發生故障的時刻開始，測量直到切換到復原資料庫並能夠接收訂單為止的時間。",
      "explanation": "復原時間不僅包括從備份復原，還包括切換連線和確認訂單服務運作所需的時間。"
    },
    {
      "id": "B",
      "text": "將訂單應用程式連線到復原資料庫，並確認測試訂單能夠登錄、復原時刻已有的訂單能夠查詢。",
      "explanation": "透過應用程式連線復原資料庫，確認使用者需要的訂單操作。"
    },
    {
      "id": "C",
      "text": "只要資料庫復原工作成功，就判斷訂單服務已經能夠復原。",
      "explanation": "復原工作成功不能確認訂單應用程式能連線復原資料庫並處理訂單。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "訂單服務營運團隊演練訂單資料庫無法使用的情況。他們將備份復原到另一個資料庫，並確認能否在故障發生後 30 分鐘內恢復訂單服務。請選擇完成該判斷所需確認的兩項。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup 還原測試",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "備份與還原",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
