## fundamentals.core-services.checkpoint.database.v1
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: fccef64a82e8b9bcb76d9eca066c264486d4cb49767ed8da1c5a4a751a0b0f72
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
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "開發人員依客戶 ID 和日期搜尋訂單，並聯結多個資料表。訂單和明細的同時更新需要交易。請選擇一項應優先考慮的服務。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "將 RDS 列為候選服務，並確認關聯式需求",
      "explanation": "聯結和交易是比較標準。"
    },
    {
      "id": "A",
      "text": "不查看需求就一律選擇 DynamoDB",
      "explanation": "確認金鑰設計後再選擇 DynamoDB。"
    },
    {
      "id": "C",
      "text": "僅使用 S3 檔名進行聯結",
      "explanation": "S3 不提供關聯式聯結。"
    },
    {
      "id": "D",
      "text": "直接將 EBS 作為跨多個 AZ 共用的資料庫",
      "explanation": "EBS 不提供資料庫查詢功能。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS 資料庫服務概觀",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "資料庫：根據查詢進行選擇",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
