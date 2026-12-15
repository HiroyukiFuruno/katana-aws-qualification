## fundamentals.core-services.checkpoint.storage.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: 644e27080e3f2a75e4295550825d46f6b83ed1e517b9a4976162935480ff9d58
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "开发人员需要让多个处理使用相当于文件名的键读取同一图像。不需要将其连接为操作系统磁盘。请选择一个符合要求的存储目标。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "将其存储为 S3 对象",
      "explanation": "可以使用键处理要共享的图像。"
    },
    {
      "id": "B",
      "text": "将其复制到每个 EC2 实例的 EBS",
      "explanation": "需要管理各个副本。"
    },
    {
      "id": "C",
      "text": "仅将其存储在 Lambda 的临时存储中",
      "explanation": "这不是持久性共享存储目标。"
    },
    {
      "id": "D",
      "text": "始终拆分并存储到 RDS",
      "explanation": "图像存储不必使用关系数据库。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon S3 用户指南",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "存储：对象还是连接的磁盘",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
