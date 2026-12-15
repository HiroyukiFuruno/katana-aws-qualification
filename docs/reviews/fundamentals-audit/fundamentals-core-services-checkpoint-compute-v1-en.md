## fundamentals.core-services.checkpoint.compute.v1
- locale: en
- revision: 2
- correct: D
- asset SHA: 6b4647aaacadf68b8b94bfdd26667107fa104b9fc0c8f9546d90b104d3e9a4a7
- question SHA: ffb6856f51726112159b872167caaf6bfc16e36d5d81a97227cb8dce88245b06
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
- locale reading judgement: en は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "A developer needs to run a short transformation only when a file arrives in S3. Choose one way to run it without the team managing the OS.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Run Lambda in response to an S3 event",
      "explanation": "This enables event-driven processing without managing a server OS."
    },
    {
      "id": "A",
      "text": "Manually log in to EC2 and run it",
      "explanation": "Manual OS operations do not meet the requirements."
    },
    {
      "id": "B",
      "text": "Use S3 as the execution environment",
      "explanation": "S3 is a storage service."
    },
    {
      "id": "C",
      "text": "Save commands in DynamoDB",
      "explanation": "DynamoDB is not a command execution environment."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda with Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Compute: Who manages the execution environment",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
