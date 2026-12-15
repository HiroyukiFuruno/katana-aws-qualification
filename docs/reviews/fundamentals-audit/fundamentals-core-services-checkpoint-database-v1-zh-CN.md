## fundamentals.core-services.checkpoint.database.v1
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: a1d8a5d1d20ecd4f6bfc2168a34824f205703a504804bec1932295317f5c8e60
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 固定キー中心で結合/複数行トランザクションが不要ならDynamoDBを比較する。顧客ID・日時検索、結合、同時更新の条件ではBが第一候補になる。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "开发人员按客户 ID 和日期搜索订单，并连接多个表。订单和明细的同时更新需要事务。请选择一个应首先考虑的服务。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "将 RDS 作为候选服务，并确认关系型要求",
      "explanation": "连接和事务是比较标准。"
    },
    {
      "id": "A",
      "text": "不查看要求就始终选择 DynamoDB",
      "explanation": "应先确认键设计，再选择 DynamoDB。"
    },
    {
      "id": "C",
      "text": "仅使用 S3 文件名进行连接",
      "explanation": "S3 不提供关系型连接。"
    },
    {
      "id": "D",
      "text": "直接将 EBS 作为跨多个 AZ 共享的数据库",
      "explanation": "EBS 不提供数据库查询功能。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS 数据库服务概览",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "数据库：根据查询进行选择",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
