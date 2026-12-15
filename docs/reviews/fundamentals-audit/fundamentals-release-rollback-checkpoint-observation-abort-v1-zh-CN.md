## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: zh-CN
- revision: 4
- correct: D
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: b8e50a58fcc1c4aa867c4fcecdd78149da69c78b9f5c303bfdcda54a58be6b74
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "在订单 API 的金丝雀发布前，运营人员已决定：如果新版本的订单完成率低于下限，就停止发布并将流量切回旧版本。新版本处理了生产请求的 5%，在观测到足够的请求后，订单完成率低于下限。运营人员首先应采取什么行动？请选择一项。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "将发送到新版本的请求扩大到全部请求。",
      "explanation": "已经满足停止条件，这会让更多用户遭遇同一问题。"
    },
    {
      "id": "B",
      "text": "停止监控订单完成率并继续发布。",
      "explanation": "取消监控不会消除完成率下降。"
    },
    {
      "id": "C",
      "text": "停止旧版本并将全部流量切换到新版本。",
      "explanation": "这样会失去切回旧版本所需的处理目标。"
    },
    {
      "id": "D",
      "text": "停止扩大发布范围，并按照预先确定的步骤将请求切回旧版本。",
      "explanation": "已满足预先确定的条件，因此可以阻止影响继续扩大。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "配置 AWS CodeDeploy 的告警和回滚",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "确定扩大发布范围和中止发布的条件",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "由于已满足中止条件，可以在不扩大影响范围的情况下开始恢复。",
    "concept": "在发布前确定监控项目、观察时间和中止条件。"
  }
}
```
