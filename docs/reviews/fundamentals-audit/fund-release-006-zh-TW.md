## fund-release-006
- locale: zh-TW
- revision: 2
- correct: B,E
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 0bfd64a47ff0eec80981aba33e0b6d0e47498fa153d73b200545f40eb1152b48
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
      "text": "分別確認更新版本與先前版本的配送登錄成功率",
      "explanation": "如此可找出會影響使用者的處理失敗。"
    },
    {
      "id": "B",
      "text": "因為整體平均值穩定，所以判斷沒有異常",
      "explanation": "僅限於部分範圍的失敗無法從整體平均值中掌握。"
    },
    {
      "id": "C",
      "text": "如果失敗符合中止條件，就停止切換至更新版本",
      "explanation": "如此可在不擴大影響範圍的情況下調查原因。"
    },
    {
      "id": "D",
      "text": "讓負責人確認復原程序和異常開始的時間",
      "explanation": "這有助於復原判斷和後續調查。"
    },
    {
      "id": "E",
      "text": "排除失敗的處理，持續發布直到成功率恢復",
      "explanation": "將失敗從彙總中排除，會使其對使用者的影響無法看見。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "Delivery API 的更新版本正在處理部分正式環境流量。API 整體平均回應時間保持穩定，但只有更新版本的配送登錄失敗增加。在此情況下，請選出兩項錯誤的判斷。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 警報與復原的設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "隱藏在整體平均值中的失敗",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
