## fundamentals.core-services.checkpoint.storage.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: b07391fe7bc859195f681e873327963edf72e48401fe2e94fb8393aa1484b324
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "開發人員需要讓多個處理使用相當於檔名的金鑰讀取同一張影像。不需要將其連接為作業系統磁碟。請選擇一個符合要求的儲存目標。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "將其儲存為 S3 物件",
      "explanation": "可以使用金鑰處理要共用的影像。"
    },
    {
      "id": "B",
      "text": "將其複製到每個 EC2 執行個體的 EBS",
      "explanation": "需要管理個別副本。"
    },
    {
      "id": "C",
      "text": "僅將其儲存在 Lambda 的暫存儲存空間中",
      "explanation": "這不是持久性的共用儲存目標。"
    },
    {
      "id": "D",
      "text": "一律分割並儲存到 RDS",
      "explanation": "影像儲存不必使用關聯式資料庫。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon S3 使用者指南",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "儲存：物件還是連接的磁碟",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
