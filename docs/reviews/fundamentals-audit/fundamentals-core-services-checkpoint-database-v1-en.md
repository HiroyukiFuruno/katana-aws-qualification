## fundamentals.core-services.checkpoint.database.v1
- locale: en
- revision: 2
- correct: B
- asset SHA: 6b4647aaacadf68b8b94bfdd26667107fa104b9fc0c8f9546d90b104d3e9a4a7
- question SHA: 536159bf907ac7d540b5242b9b343f3783fd45ab563fb90970d12f9574ac50f1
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
- locale reading judgement: en は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "A developer searches orders by customer ID and date and joins multiple tables. Transactions are required for simultaneous updates to orders and details. Choose one service to consider first.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Consider RDS and verify the relational requirements",
      "explanation": "Joins and transactions are the comparison criteria."
    },
    {
      "id": "A",
      "text": "Always choose DynamoDB without reviewing the requirements",
      "explanation": "Choose DynamoDB after verifying the key design."
    },
    {
      "id": "C",
      "text": "Join using only S3 file names",
      "explanation": "S3 does not provide relational joins."
    },
    {
      "id": "D",
      "text": "Make EBS a shared database directly across multiple AZs",
      "explanation": "EBS does not provide database query capabilities."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS database services overview",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Database: Choose based on the queries",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
