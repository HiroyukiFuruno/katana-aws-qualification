## fund-release-012
- locale: en
- revision: 2
- correct: B,E
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 4516b0893d6f76cbce6b37bec13941857ee8bf9d944981b80a720682048882ad
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "Verify whether the previous version can read data written by the updated version.",
      "explanation": "This verification is necessary to roll back the application."
    },
    {
      "id": "B",
      "text": "Assume that applying the previous version automatically reverts the schema changes as well.",
      "explanation": "Deploying an application does not revert the database structure."
    },
    {
      "id": "C",
      "text": "Prepare a restoration target and verify that the application can use the restored data.",
      "explanation": "You can verify that the combination of the data and application works."
    },
    {
      "id": "D",
      "text": "When restoring from a backup, decide how to handle new reservations created after the backup was taken.",
      "explanation": "Data created after the restoration point may be lost."
    },
    {
      "id": "E",
      "text": "Because the backup was created successfully, skip validating the restoration procedure.",
      "explanation": "The existence of a backup alone does not confirm the restoration procedure or the time required."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "An updated version of a reservation API also changes the data structure. The operations team is planning how far back the application and data can be restored during a failure. Select two incorrect ideas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Prescriptive Guidance: Database Schema Changes",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Distinguish application recovery from data recovery",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
