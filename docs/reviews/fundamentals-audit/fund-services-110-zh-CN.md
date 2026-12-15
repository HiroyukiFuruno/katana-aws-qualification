## fund-services-110
- locale: zh-CN
- revision: 3
- correct: C,D
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: 7d7abe728b58e04f9dc4e5244bec07615d3c671092ec304373142530260d72d0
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
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "整理由谁在何时处理什么内容。",
      "explanation": "这将成为判断执行方式的依据。"
    },
    {
      "id": "B",
      "text": "确认数据的形式和搜索方式。",
      "explanation": "这是选择存储服务和数据库所必需的。"
    },
    {
      "id": "C",
      "text": "先选择自己熟悉的服务，再让需求去适应这些服务。",
      "explanation": "先拆分并比较需求。"
    },
    {
      "id": "D",
      "text": "始终只使用一个服务承担所有职责。",
      "explanation": "考虑按职责组合多个服务。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "配送服务的开发团队会存储从配送人员处收到的图像，并创建一个按追踪编号搜索配送历史记录的功能。请选择两项作为 AWS 服务选择步骤时不正确的做法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "组合：将需求按职责拆分",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
