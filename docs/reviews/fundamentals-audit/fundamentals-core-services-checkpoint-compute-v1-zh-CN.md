## fundamentals.core-services.checkpoint.compute.v1
- locale: zh-CN
- revision: 2
- correct: D
- asset SHA: ba8a22a078ba081f50e787a8157d6457135fd52a7dd2087f59b1f45bf9498b3f
- question SHA: 323ba9c0b937ccd61ae02aca8c4d96b62a59940c5bc5269dbdaeb44200c69778
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: zh-CN は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "开发人员需要仅在文件到达 S3 时运行一个简短的转换处理。请选择一种无需团队管理操作系统即可运行该处理的方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "由 S3 事件触发运行 Lambda",
      "explanation": "无需管理服务器操作系统即可进行事件驱动处理。"
    },
    {
      "id": "A",
      "text": "手动登录 EC2 并运行",
      "explanation": "手动进行操作系统运维不符合要求。"
    },
    {
      "id": "B",
      "text": "将 S3 用作运行环境",
      "explanation": "S3 是存储服务。"
    },
    {
      "id": "C",
      "text": "将命令保存到 DynamoDB",
      "explanation": "DynamoDB 不是命令执行环境。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "使用 Amazon S3 的 AWS Lambda",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "计算：由谁管理运行环境",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
