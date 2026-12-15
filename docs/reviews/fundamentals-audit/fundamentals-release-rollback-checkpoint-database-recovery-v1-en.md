## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: en
- revision: 2
- correct: C,D
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: bfb232c9dc20502da0954c8a7af09e01f1b5a4b4c3daf192697bbf0bcc4a816a
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "With the old and new order APIs running concurrently, you are changing the column that stores delivery destinations. Select two actions that operations personnel should take for a safe migration and recovery.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Delete the old column while the previous version is still running",
      "explanation": "If the previous version uses that column, processing will fail."
    },
    {
      "id": "B",
      "text": "Do not record database changes",
      "explanation": "A change history is needed to investigate incidents and decide how to restore the system."
    },
    {
      "id": "C",
      "text": "Add the new column and test the old and new read and write operations in advance",
      "explanation": "This verifies that the previous and updated versions can use the same database."
    },
    {
      "id": "D",
      "text": "Restore from a backup to a separate environment and try to verify the order data",
      "explanation": "This verifies the data and procedures needed after restoration."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS Prescriptive Guidance: Database Schema Changes",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Create a data structure usable by both old and new applications",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "This verifies that the previous and updated versions can use the same database. This verifies the data and procedures needed after restoration.",
    "concept": "Add and migrate first, then remove the old structure after the previous version is no longer needed."
  }
}
```
