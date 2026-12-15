## fundamentals.core-services.checkpoint.compute.v1
- locale: ja
- revision: 2
- correct: D
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 6b29bc2824bbb783a2dd3ab55cfb911d196d69c8f4a0d3d75163798d0a89c8dd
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
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "開発者は、ファイルがS3へ到着したときだけ短い変換処理を実行します。OSの管理をチームで行わずに実行する方式を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "S3イベントを契機にLambdaを実行する",
      "explanation": "サーバーOSを管理せずイベント駆動で処理できます。"
    },
    {
      "id": "A",
      "text": "EC2へ手動ログインして実行する",
      "explanation": "手動OS運用は要件に合いません。"
    },
    {
      "id": "B",
      "text": "S3を実行環境にする",
      "explanation": "S3は保存サービスです。"
    },
    {
      "id": "C",
      "text": "DynamoDBへコマンドを保存する",
      "explanation": "DynamoDBはコマンド実行環境ではありません。"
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
  "title": "計算: 実行環境を誰が扱うか",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
