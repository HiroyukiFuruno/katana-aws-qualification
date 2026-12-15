## fundamentals.core-services.checkpoint.composition.v1
- locale: en
- revision: 2
- correct: B,C
- asset SHA: 6b4647aaacadf68b8b94bfdd26667107fa104b9fc0c8f9546d90b104d3e9a4a7
- question SHA: 062500cef2d25fba365d41dbdef2e6bd2e1d09ada9a5df9cc2cf2b8aa4545b95
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: en は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "An e-commerce development team is designing functions to store and transform product images and to let staff search orders. Choose two appropriate ways to divide responsibilities for image storage and order searches, respectively.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Assign image storage to S3 objects",
      "explanation": "Images can be stored and retrieved by key."
    },
    {
      "id": "C",
      "text": "Compare order searches against the requirements for RDS or DynamoDB",
      "explanation": "Use search characteristics as input for database selection."
    },
    {
      "id": "A",
      "text": "Consolidate all requirements into manually managed files on EBS",
      "explanation": "This ignores the difference between storage formats and queries."
    },
    {
      "id": "D",
      "text": "Perform image transformation using only database search functionality",
      "explanation": "Transformation is a computing responsibility."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Combination: Break Requirements Down into Responsibilities",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
