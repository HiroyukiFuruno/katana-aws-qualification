## fund-release-005
- locale: zh-TW
- revision: 3
- correct: B,C
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 5a3fdf57849f7535d8dbe1809db2c7aadb3bb6684db4890097095c36b593bce5
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
      "text": "不擴大發布範圍，檢查日誌和測量路徑，然後重新測量新版本的訂單完成率。",
      "explanation": "恢復測量後，才能判斷是否符合逐步擴大發布範圍的條件。"
    },
    {
      "id": "B",
      "text": "由於沒有記錄新版本的訂單完成率，因此判斷它沒有低於下限。",
      "explanation": "沒有測量值就無法與下限比較。"
    },
    {
      "id": "C",
      "text": "如果整體訂單完成率達到下限，就認為新版本也達到下限，並切換剩餘流量。",
      "explanation": "新版本只處理全部請求的 5%，其失敗可能被舊版本處理請求的成功結果掩蓋。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "負責更新訂單 API 的營運人員已將生產請求的 5% 傳送到新版本。日誌確認新版本正在處理請求，但無法測量新版本的訂單完成率。若要擴大發布範圍，新版本的訂單完成率必須達到預先設定的下限。此時哪些判斷是錯誤的？請選擇兩項。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 警報與復原的設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "監控資料不足時",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
