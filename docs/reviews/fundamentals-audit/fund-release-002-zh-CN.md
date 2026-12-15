## fund-release-002
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: fbb8b40a6087956329c74b2da16e2e9f4ff133fc27ec6b1ce335ce57345a5d45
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "可以在切换用户之前验证新环境",
      "explanation": "可以在保持当前环境运行的同时准备新环境。"
    },
    {
      "id": "B",
      "text": "确认同时运行的两个环境的容量",
      "explanation": "需要具备临时运行两个环境的足够容量。"
    },
    {
      "id": "C",
      "text": "切回用户后，共享数据的更改也会自动恢复",
      "explanation": "切回流量的操作不会更改数据。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "预订 API 的运营人员同时运行当前环境和更新后的环境，并在验证后将用户流量切换到更新后的环境。请选择一项关于蓝绿部署的错误描述。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon ECS 部署控制器和策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "在两个环境之间切换",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
