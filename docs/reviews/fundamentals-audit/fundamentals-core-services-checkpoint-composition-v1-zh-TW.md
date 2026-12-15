## fundamentals.core-services.checkpoint.composition.v1
- locale: zh-TW
- revision: 2
- correct: B,C
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: 9357b98e75b7ca7e983cfde5b784b59d92e8b05622e56b8774b91eddef2ae881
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
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "電子商務開發團隊正在設計儲存與轉換商品圖片的功能，以及讓負責人員搜尋訂單的功能。請分別為圖片儲存和訂單搜尋選出兩種適當的職責分工方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "將圖片儲存分配給 S3 物件",
      "explanation": "可以依金鑰儲存及參照圖片。"
    },
    {
      "id": "C",
      "text": "將訂單搜尋與 RDS 或 DynamoDB 的需求進行比較",
      "explanation": "將搜尋特性作為選擇資料庫的輸入。"
    },
    {
      "id": "A",
      "text": "將所有需求集中到 EBS 上的手動管理檔案",
      "explanation": "這忽略了儲存形式與查詢之間的差異。"
    },
    {
      "id": "D",
      "text": "僅使用資料庫搜尋功能執行圖片轉換",
      "explanation": "轉換是計算處理的職責。"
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
  "title": "組合：將需求分解為職責",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
