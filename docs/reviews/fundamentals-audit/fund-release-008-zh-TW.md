## fund-release-008
- locale: zh-TW
- revision: 3
- correct: C
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: effff787c9ba8c8740589f258cb906c4227e30cff0150df51e7d5e92d1f3d79c
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
      "text": "找出新版本儲存的預約，並確認哪些使用者的查詢會受到影響。",
      "explanation": "已寫入的資料也需要處理，因此必須調查影響範圍。"
    },
    {
      "id": "B",
      "text": "準備能讀取新格式的修正版，並驗證它能查詢既有預約以及新版本儲存的預約。",
      "explanation": "可以確認在保留新舊資料的情況下恢復服務的方案。"
    },
    {
      "id": "C",
      "text": "判斷只要將流量切回舊版本，預約資料格式就會自動恢復為舊格式。",
      "explanation": "切換請求的目標不會改變已儲存的資料。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "預約 API 的營運人員確認，新版本將部分預約以舊版本無法讀取的格式儲存。為了在不遺失已儲存預約的情況下恢復預約查詢，哪項判斷是錯誤的？請選擇一項。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 的回復與重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切回不會變更資料",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
