## fundamentals.core-services.checkpoint.composition.v1
- locale: zh-CN
- revision: 2
- correct: B,C
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: 548a41c981917778dc93e1ba483d6b63c652e93811893d9ae2919b3fb8059122
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "一个电子商务开发团队正在设计用于存储和转换商品图片，以及让工作人员搜索订单的功能。请分别为图片存储和订单搜索选择两种适当的职责划分方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "将图片存储分配给 S3 对象",
      "explanation": "可以按键存储和检索图片。"
    },
    {
      "id": "C",
      "text": "根据 RDS 或 DynamoDB 的需求比较订单搜索",
      "explanation": "将搜索特性作为选择数据库的输入。"
    },
    {
      "id": "A",
      "text": "将所有需求集中到 EBS 上的手动管理文件中",
      "explanation": "这忽略了存储形式与查询之间的差异。"
    },
    {
      "id": "D",
      "text": "仅使用数据库搜索功能执行图片转换",
      "explanation": "转换属于计算处理职责。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "组合：将需求分解为职责",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
