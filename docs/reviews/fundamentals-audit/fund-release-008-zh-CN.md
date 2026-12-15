## fund-release-008
- locale: zh-CN
- revision: 3
- correct: C
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 58ceed044c69f12289423712eb99b721c3ce0feac74eb4e078f069f2adbb46a6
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
      "text": "确定新版本保存的预约，并确认哪些用户的查询会受到影响。",
      "explanation": "已经写入的数据也需要处理，因此必须调查影响范围。"
    },
    {
      "id": "B",
      "text": "准备能够读取新格式的修正版，并验证它能查询现有预约以及新版本保存的预约。",
      "explanation": "可以确认在保留新旧数据的情况下恢复服务的方案。"
    },
    {
      "id": "C",
      "text": "判断只要将流量切回旧版本，预约数据格式就会自动恢复为旧格式。",
      "explanation": "切换请求的目标不会改变已经保存的数据。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "预约 API 的运营人员确认，新版本将部分预约以旧版本无法读取的格式保存。为了在不丢失已保存预约的情况下恢复预约查询，哪项判断是错误的？请选择一项。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 的回滚与重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切回不会改变数据",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
