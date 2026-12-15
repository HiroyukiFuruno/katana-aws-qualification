## fund-services-109
- locale: zh-CN
- revision: 3
- correct: A,E
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: 6b946b342a3148747c2a6f44092d9ad40f75f24d0d4134bf74906253019dad75
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "将原始照片保存到 IAM policy 中。",
      "explanation": "IAM policy 定义访问权限。"
    },
    {
      "id": "B",
      "text": "将原始照片保存到 S3。",
      "explanation": "可以将照片作为对象保存。"
    },
    {
      "id": "C",
      "text": "比较由到达事件触发的 Lambda 转换。",
      "explanation": "这适合短时的事件驱动处理。"
    },
    {
      "id": "D",
      "text": "根据帖子的搜索需求选择数据库。",
      "explanation": "比较搜索方式和一致性要求。"
    },
    {
      "id": "E",
      "text": "仅使用 S3 运行常驻操作系统服务。",
      "explanation": "S3 不是计算执行环境。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "照片共享应用的开发团队会存储用户发布的照片，在收到照片时创建缩略图，并让用户能够搜索其帖子。请选择两项作为 AWS 处理分工时不正确的做法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 存储服务概览",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "组合：将需求按职责拆分",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
