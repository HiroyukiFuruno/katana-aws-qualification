## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 48efbb51bb1516931118bd17d9d2495f8246bda8aa3d3f8197b92f5aa35806ca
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "订单 API 的运维团队希望先仅使用 5% 的生产请求验证更新版本，然后再切换全部流量。请选择一种能够直接满足此要求的方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "批量替换任务",
      "explanation": "一次性全部替换无法将影响范围限制在最初的 5%。"
    },
    {
      "id": "B",
      "text": "同时切换所有请求",
      "explanation": "没有时间通过部分实际流量进行验证。"
    },
    {
      "id": "C",
      "text": "金丝雀部署",
      "explanation": "这种方式会先仅将一部分请求发送到更新版本。"
    },
    {
      "id": "D",
      "text": "数据库备份",
      "explanation": "备份是为恢复做准备，并不会分配流量。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Amazon ECS 部署控制器和策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "选择流量范围和切换方式",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "这种方式会先仅将一部分请求发送到更新版本。",
    "concept": "区分任务替换与切换用户流量发送的目标。"
  }
}
```
