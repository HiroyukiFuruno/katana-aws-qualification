## fundamentals.core-services.checkpoint.compute.v1
- locale: zh-TW
- revision: 2
- correct: D
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: 84090d96f26104e7fcb37c03eb93576052e857e8ee5178c28a5c5bedfdbab03d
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
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "開發人員需要僅在檔案抵達 S3 時執行簡短的轉換處理。請選擇一種不需要團隊管理作業系統即可執行該處理的方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "由 S3 事件觸發執行 Lambda",
      "explanation": "無需管理伺服器作業系統即可進行事件驅動處理。"
    },
    {
      "id": "A",
      "text": "手動登入 EC2 並執行",
      "explanation": "手動進行作業系統維運不符合要求。"
    },
    {
      "id": "B",
      "text": "將 S3 用作執行環境",
      "explanation": "S3 是儲存服務。"
    },
    {
      "id": "C",
      "text": "將命令儲存至 DynamoDB",
      "explanation": "DynamoDB 不是命令執行環境。"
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
  "title": "運算：由誰管理執行環境",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
