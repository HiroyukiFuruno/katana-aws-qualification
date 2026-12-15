## fund-release-001
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 6f1717c8b80f594821d2fb18695707776d116a334652c4e2b317a0ccc453d8ef
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
      "text": "採用金絲雀部署，使用目前執行中的版本處理其餘請求",
      "explanation": "在限制初始發布範圍的同時，可以驗證更新版本的結果。"
    },
    {
      "id": "B",
      "text": "在發布更新版本之前，停止目前執行中版本的所有執行個體",
      "explanation": "停止目前執行中的版本後，便無法處理其餘請求。"
    },
    {
      "id": "C",
      "text": "在滾動更新中，一律同時替換所有任務",
      "explanation": "在滾動更新中，會依序替換任務。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "負責更新付款 API 的人員會先將一部分生產請求傳送至更新版本，並驗證結果。請選出一項正確描述此方法的說法。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS 部署控制器與策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "從少量流量開始發布的方法",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
