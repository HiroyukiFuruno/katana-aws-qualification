## fund-release-007
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: e85715e252eeea60d80d3c031a58c7d83af43b5a845ce70f8f11aeab6629ed68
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
      "text": "重新部署故障發生前的應用程式",
      "explanation": "此操作會恢復至先前的執行組態。"
    },
    {
      "id": "B",
      "text": "保留目前版本並進行修正後部署",
      "explanation": "這是發布修正版的方法，而不是恢復至先前版本的操作。"
    },
    {
      "id": "C",
      "text": "刪除錯誤日誌",
      "explanation": "應用程式版本不會變更，故障也不會獲得解決。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "庫存 API 的更新版本發生故障。已確認使用先前的版本可以讀取目前的資料。請選擇一項屬於回復的操作。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 的回復與重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "回復的意義",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
