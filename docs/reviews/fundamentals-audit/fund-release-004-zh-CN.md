## fund-release-004
- locale: zh-CN
- revision: 3
- correct: A,C
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: ac60c80c7d32c16104f9f50ce5acba615da58d66436624c8f90e468494639eee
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "观测时间，以及停止扩大发布的错误率或响应时间标准",
      "explanation": "这样可以预先统一判断指标的方式。"
    },
    {
      "id": "B",
      "text": "即使更新版本出现异常，也必须在计划时间将其全面发布的方针",
      "explanation": "需要遵循规定的安全条件，而不是优先遵循发布时间。"
    },
    {
      "id": "C",
      "text": "用于比较更新版本与之前版本的操作和指标",
      "explanation": "这样可以观察相同操作之间的差异；与只看整体平均值相比，不容易漏掉更新版本的失败。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "Search API 的负责人将更新版本发布到部分生产请求中。为了尽早发现更新版本导致的异常，请选择两项应在发布前确定的内容。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 警报和回滚的配置",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "发布前确定的中止条件",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
