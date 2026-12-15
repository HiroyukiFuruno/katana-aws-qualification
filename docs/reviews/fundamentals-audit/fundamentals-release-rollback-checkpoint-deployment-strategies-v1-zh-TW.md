## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: c0f8ee8af39d8a6c1a6e17f25071d1c6c95546afd91c8c7f35cf7cca97920d73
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "訂單 API 的營運團隊希望先只使用 5% 的生產請求驗證更新版本，然後再切換全部流量。請選擇一種能直接滿足此要求的方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "批次替換任務",
      "explanation": "一次全部替換無法將影響範圍限制在最初的 5%。"
    },
    {
      "id": "B",
      "text": "同時切換所有請求",
      "explanation": "沒有時間透過部分實際流量進行驗證。"
    },
    {
      "id": "C",
      "text": "金絲雀部署",
      "explanation": "這種方式會先只將一部分請求傳送到更新版本。"
    },
    {
      "id": "D",
      "text": "資料庫備份",
      "explanation": "備份是為復原做準備，不會分配流量。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Amazon ECS 部署控制器與策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "選擇流量範圍與切換方式",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "這種方式會先只將一部分請求傳送到更新版本。",
    "concept": "區分任務替換與切換使用者流量傳送的目標。"
  }
}
```
