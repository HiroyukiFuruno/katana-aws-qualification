## fund-data-109
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: d4cc8007f6f282974326d14507b6c070f0133c72de6f24556102ab5a8993181c
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "从假定发生故障的时刻开始，测量直到切换到恢复数据库并能够接收订单为止的时间。",
      "explanation": "恢复时间不仅包括从备份恢复，还包括切换连接和确认订单服务运行所需的时间。"
    },
    {
      "id": "B",
      "text": "将订单应用程序连接到恢复数据库，并确认测试订单能够登记、恢复时刻已有的订单能够查询。",
      "explanation": "通过应用程序连接恢复数据库，确认用户需要的订单操作。"
    },
    {
      "id": "C",
      "text": "只要数据库恢复作业成功，就判断订单服务已经能够恢复。",
      "explanation": "恢复作业成功不能确认订单应用程序能连接恢复数据库并处理订单。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "订单服务运营团队演练订单数据库不可用时的情况。他们将备份恢复到另一个数据库，并确认能否在故障发生后 30 分钟内恢复订单服务。请选择完成该判断所需确认的两项。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup 恢复测试",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "备份与恢复",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
