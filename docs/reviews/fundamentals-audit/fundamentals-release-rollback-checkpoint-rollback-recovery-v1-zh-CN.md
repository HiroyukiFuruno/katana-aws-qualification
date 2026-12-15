## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: e9b8a33780d372f660c9ed0361d14c3fded089a3636b3fe5ef708cffb3ae16da
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "订单 API 的更新版本存在缺陷。数据格式和依赖项没有变化，并且以前的版本仍在运行。请选择一种能够最快恢复用户处理的措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "执行切回以前版本的步骤，并确认实际的订单处理",
      "explanation": "由于已确认兼容性，可以选择切换到以前的版本。"
    },
    {
      "id": "B",
      "text": "在调查完成之前继续切换到更新版本",
      "explanation": "这会扩大故障的影响范围，因此不合适。"
    },
    {
      "id": "C",
      "text": "为保险起见写回所有订单",
      "explanation": "没有迹象表明需要写回数据。"
    },
    {
      "id": "D",
      "text": "仅停止监控通知",
      "explanation": "停止通知并不能恢复用户处理。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS CodeDeploy 的回滚和重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "选择切回以前版本并应用修复版本",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "由于已确认兼容性，可以选择切换到以前的版本。",
    "concept": "应用以前的版本之前，检查其与数据和依赖项的兼容性。"
  }
}
```
