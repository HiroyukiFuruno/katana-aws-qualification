## fund-release-004
- locale: zh-TW
- revision: 3
- correct: A,C
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 7deb111584c04c964eb9714713f001f40c6abcebbfa59e62fa8cef8981f503c6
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
      "text": "觀測時間，以及停止擴大發布的錯誤率或回應時間標準",
      "explanation": "如此即可事先統一判斷指標的方式。"
    },
    {
      "id": "B",
      "text": "即使更新版本出現異常，也必須在預定時間全面發布的方針",
      "explanation": "必須遵循規定的安全條件，而不是優先遵循發布時間。"
    },
    {
      "id": "C",
      "text": "用來比較更新版本與先前版本的操作和指標",
      "explanation": "如此可觀察相同操作之間的差異；相較於只查看整體平均值，更不容易遺漏更新版本的失敗。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "Search API 的負責人將更新版本發布給部分正式環境請求。為了及早發現更新版本造成的異常，請選出兩項應在發布前決定的內容。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 警報與復原的設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "發布前決定的中止條件",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
