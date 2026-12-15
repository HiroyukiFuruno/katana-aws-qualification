## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: zh-TW
- revision: 4
- correct: D
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 725c4a441516ea2c1a3f190871b3639a116c94aec7a5f3d073c48fc2e41cb1b4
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "在訂單 API 的金絲雀發布前，營運人員已決定：如果新版本的訂單完成率低於下限，就停止發布並將流量切回舊版本。新版本處理了生產請求的 5%，在觀測到足夠的請求後，訂單完成率低於下限。營運人員首先應採取什麼行動？請選擇一項。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "將傳送到新版本的請求擴大到全部請求。",
      "explanation": "已經符合停止條件，這會讓更多使用者遭遇同一問題。"
    },
    {
      "id": "B",
      "text": "停止監控訂單完成率並繼續發布。",
      "explanation": "取消監控不會消除完成率下降。"
    },
    {
      "id": "C",
      "text": "停止舊版本並將全部流量切換到新版本。",
      "explanation": "如此會失去切回舊版本所需的處理目標。"
    },
    {
      "id": "D",
      "text": "停止擴大發布範圍，並按照預先確定的步驟將請求切回舊版本。",
      "explanation": "已符合預先確定的條件，因此可以阻止影響繼續擴大。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "設定 AWS CodeDeploy 的警示與回復",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "決定擴大發布範圍與中止發布的條件",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "由於已滿足中止條件，可以在不擴大影響範圍的情況下開始復原。",
    "concept": "在發布前決定監控項目、觀察時間與中止條件。"
  }
}
```
