## fund-release-011
- locale: en
- revision: 3
- correct: B
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: cbfc5ea3d8714921b80303de901db31b42e7a08088dcbc46cf1375ad027d23e8
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Identify orders accepted by the original database after 09:00.",
      "explanation": "This reveals the difference between the restored state and orders accepted after the restore point."
    },
    {
      "id": "B",
      "text": "Because the restore completed, conclude that orders after 09:00 are also all present in the restored database.",
      "explanation": "The restore used a snapshot from 09:00, so orders accepted afterward are not included in it."
    },
    {
      "id": "C",
      "text": "Before switching, reconcile the orders in the original and restored databases and decide which differences to apply to the restored database.",
      "explanation": "This keeps already accepted orders available after the switch."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "An operator of an order service restored a database to a separate database from a snapshot taken at 09:00. The original service continued accepting orders after 09:00, and traffic has not yet been switched to the restored database. Which decision is incorrect when switching without losing accepted orders? Select one.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Restoring from an Amazon RDS snapshot",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Orders placed after the backup",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
