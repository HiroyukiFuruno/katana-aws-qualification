## fund-release-003
- locale: zh-CN
- revision: 2
- correct: A,D
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: d0ffe92e3a08f8e80b12392b008c88f88faabd810a24bc07d59521bcc80347a7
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
      "text": "确定最初发送到更新版本的请求比例",
      "explanation": "这是选择能够限制影响的方式所需的条件。"
    },
    {
      "id": "B",
      "text": "即使旧版本和更新版本使用相同的数据，也不调查兼容性",
      "explanation": "无论采用哪种方式，都必须确认共享数据的兼容性。"
    },
    {
      "id": "C",
      "text": "即使没有监控，运营人员也一次性切换所有用户",
      "explanation": "这会使异常检测和影响范围限制更加困难。"
    },
    {
      "id": "D",
      "text": "确认可并行运行环境的容量以及切回步骤",
      "explanation": "这样可以判断在环境之间切换的方式是否可行。"
    },
    {
      "id": "E",
      "text": "认为只要确定了方式，就能从所有故障中自动恢复",
      "explanation": "数据或外部依赖项的问题需要单独确认。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "预订 API 的运营团队可以使用临时的额外容量，但希望在新功能出现异常时限制对用户的影响。请选择在选择方式时应采取的两项措施。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS 部署控制器和策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "根据要求选择发布方式",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
