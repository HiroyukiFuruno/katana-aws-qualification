## fund-release-009
- locale: zh-CN
- revision: 2
- correct: A,D
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 87330708a943e9e633867706916c95943f04eae1e645a5c57a9bf05699d862f1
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
      "text": "确认实际创建订单和查询订单是否成功",
      "explanation": "这可以确认业务所需的操作已经恢复。"
    },
    {
      "id": "B",
      "text": "仅因切换操作完成就判断已经恢复",
      "explanation": "还需要另外确认处理是否确实已经恢复。"
    },
    {
      "id": "C",
      "text": "删除故障期间的所有订单",
      "explanation": "如果不先确认订单是未处理订单还是重复订单就删除，可能会丢失正确的订单。"
    },
    {
      "id": "D",
      "text": "区分故障期间保存的订单和应重新处理的订单",
      "explanation": "这可以确认部署回滚对数据造成影响的范围。"
    },
    {
      "id": "E",
      "text": "因为已恢复到之前的版本，所以不检查监控指标",
      "explanation": "即使是之前的版本，也不一定能在当前环境中正常运行。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "出现费用计算异常的订单 API 已切回之前的版本。请选择两项运维人员用来确认对用户的影响已经消除的步骤。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 的回滚与重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切回后确认服务",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
