## fundamentals.core-services.checkpoint.database.v1
- locale: ja
- revision: 2
- correct: B
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 4dea94525f1dc98167577d2e9df4b8c9ac8e21556f1731c222c05bd009e1112b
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
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "開発者は、注文を顧客IDと日時で検索し、複数のテーブルを結合します。注文と明細の同時更新にはトランザクションが必要です。最初に検討するサービスを1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "RDSを候補にしてリレーショナル要件を確認する",
      "explanation": "結合とトランザクションが比較軸です。"
    },
    {
      "id": "A",
      "text": "要件を見ずDynamoDBを必ず選ぶ",
      "explanation": "DynamoDBはキー設計を確認して選びます。"
    },
    {
      "id": "C",
      "text": "S3のファイル名だけで結合する",
      "explanation": "S3はリレーショナル結合を提供しません。"
    },
    {
      "id": "D",
      "text": "EBSを複数AZから直接共有DBにする",
      "explanation": "EBSはDBの問い合わせ機能を提供しません。"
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
  "title": "データベース: 問い合わせから選ぶ",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
