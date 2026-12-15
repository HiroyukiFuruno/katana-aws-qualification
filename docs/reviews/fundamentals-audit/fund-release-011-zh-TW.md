## fund-release-011
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 53ba927b623865e386b9b00a652c9633839aba481c7d76d738043ffc3749c2ab
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "找出 09:00 之後由原資料庫接收的訂單。",
      "explanation": "可以掌握恢復時刻的狀態與之後接收的訂單之間的差異。"
    },
    {
      "id": "B",
      "text": "判斷恢復已完成，因此 09:00 之後的訂單也全部已經進入復原的資料庫。",
      "explanation": "復原使用的是 09:00 時刻的快照，因此之後接收的訂單不包含在其中。"
    },
    {
      "id": "C",
      "text": "在切換前比對原資料庫和復原資料庫中的訂單，並決定要套用到復原資料庫的差異及其步驟。",
      "explanation": "如此切換後仍能處理已接收的訂單。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "訂單服務的營運人員從 09:00 時刻的資料庫快照恢復到另一個資料庫。原服務在 09:00 之後仍持續接收訂單，而且尚未切換到復原的資料庫。為了在不遺失已接收訂單的情況下切換，哪項判斷是錯誤的？請選擇一項。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "從 Amazon RDS 快照復原",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "備份後建立的訂單",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
