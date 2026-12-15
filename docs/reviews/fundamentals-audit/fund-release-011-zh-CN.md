## fund-release-011
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 6fd3d1a0ed4dca53e7ff91049dd41d857db891438ad4e90a35fb883a6e81a741
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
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
      "text": "确定 09:00 之后由原数据库接收的订单。",
      "explanation": "可以掌握恢复时刻的状态与之后接收的订单之间的差异。"
    },
    {
      "id": "B",
      "text": "判断恢复已完成，因此 09:00 之后的订单也全部已经进入恢复的数据库。",
      "explanation": "恢复使用的是 09:00 时刻的快照，因此之后接收的订单不包含在其中。"
    },
    {
      "id": "C",
      "text": "在切换前对比原数据库和恢复数据库中的订单，并决定要应用到恢复数据库的差异及其步骤。",
      "explanation": "这样切换后仍能处理已经接收的订单。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "订单服务的运营人员从 09:00 时刻的数据库快照恢复到了另一个数据库。原服务在 09:00 之后仍继续接收订单，并且尚未切换到恢复的数据库。为了在不丢失已接收订单的情况下切换，哪项判断是错误的？请选择一项。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "从 Amazon RDS 快照恢复",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "备份后下的订单",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
