## fund-services-109
- locale: zh-TW
- revision: 3
- correct: A,E
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: c09c48dbcaa26fc23fcd0a22a2f797e9c505ae2c64f75d9db70c4c2b17fa6021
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
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "將原始照片儲存到 IAM policy。",
      "explanation": "IAM policy 定義存取權限。"
    },
    {
      "id": "B",
      "text": "將原始照片儲存到 S3。",
      "explanation": "可以將照片以物件形式儲存。"
    },
    {
      "id": "C",
      "text": "比較由抵達事件觸發的 Lambda 轉換。",
      "explanation": "這適合短時間的事件驅動處理。"
    },
    {
      "id": "D",
      "text": "根據貼文的搜尋需求選擇資料庫。",
      "explanation": "比較搜尋方式與一致性需求。"
    },
    {
      "id": "E",
      "text": "只使用 S3 執行常駐作業系統服務。",
      "explanation": "S3 不是計算執行環境。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "照片分享應用程式的開發團隊會儲存使用者發布的照片，在收到照片時建立縮圖，並讓使用者能夠搜尋貼文。請選出兩項作為 AWS 處理分工時不正確的做法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 儲存服務概觀",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "組合：按職責拆解需求",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
