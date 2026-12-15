## fund-data-108
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: f8195183168f27964a3c2febf3e736a69cb5825436502f88a9642a8d6d11eea3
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "測量復原時間並與 RTO 比較",
      "explanation": "這樣可以實際測量所需時間。"
    },
    {
      "id": "B",
      "text": "不確認還原後的訂單數量",
      "explanation": "無法判斷一致性。"
    },
    {
      "id": "C",
      "text": "確認復原時間點並與 RPO 比較",
      "explanation": "這樣可以確認復原到什麼程度。"
    },
    {
      "id": "D",
      "text": "決定隔離的還原目標並進行測試",
      "explanation": "先準備不會影響生產環境的還原目標。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "訂單服務的營運團隊為因應故障，驗證是否能從資料庫備份還原訂單資料。復原時間和可接受的資料遺失量都有目標。請選擇一項錯誤的驗證程序。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup 還原測試",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "復原目標",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
