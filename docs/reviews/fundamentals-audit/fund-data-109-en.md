## fund-data-109
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 2a2f477fc095e2363192acb3e85656f8977a6173f15ccfd163179e85816c29df
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Measure the time from the assumed failure point until switching to the restored database makes it possible to accept orders.",
      "explanation": "Recovery time includes not only restoring the backup, but also switching the connection and verifying that the order service works."
    },
    {
      "id": "B",
      "text": "Connect the order application to the restored database and verify that a test order can be registered and orders present at the restore point can be queried successfully.",
      "explanation": "Verify the order operations users need by connecting the application to the restored database."
    },
    {
      "id": "C",
      "text": "If the database restore job succeeds, conclude that the order service has resumed.",
      "explanation": "A successful restore job alone does not verify that the order application can connect to the restored database and process orders."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "An operations team for an order-processing service practices for an unavailable order database. They restore a backup to another database and verify whether the order service can resume within 30 minutes of the failure. Select two checks required for this judgment.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Backup and restoration",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
