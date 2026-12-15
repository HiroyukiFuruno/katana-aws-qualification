## fund-release-008
- locale: en
- revision: 3
- correct: C
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 143d386e7b2ca4e53c112fb05f7bfa79a13ff7d3bee05b123f67595375c2f5bc
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
      "text": "Identify the reservations stored by the new version and determine which users' lookups are affected.",
      "explanation": "The already-written data also requires a response, so the impact must be identified."
    },
    {
      "id": "B",
      "text": "Prepare a fixed version that can read the new format and verify that it can look up both existing reservations and those stored by the new version.",
      "explanation": "This verifies a recovery option that retains both old and new data."
    },
    {
      "id": "C",
      "text": "Conclude that routing traffic back to the previous version automatically changes the reservation data back to the previous format.",
      "explanation": "Changing the request destination does not change data that has already been stored."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "The operator of a reservations API confirms that the new version stored some reservations in a format the previous version cannot read. To restore reservation lookup without losing stored reservations, which decision is incorrect? Select one.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy rollback and redeployment",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Data does not change during a rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
