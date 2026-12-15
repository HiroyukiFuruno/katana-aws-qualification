## fund-release-009
- locale: en
- revision: 2
- correct: A,D
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 9f94ad42310d682b38697ead256495d417a1605a1a2a6c101dd571c589857d2b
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
      "text": "Verify that actual order creation and lookup succeed",
      "explanation": "This confirms that the operations required for business have been restored."
    },
    {
      "id": "B",
      "text": "Judge that recovery is complete just because the switch has finished",
      "explanation": "It is necessary to separately verify that processing has actually been restored."
    },
    {
      "id": "C",
      "text": "Delete all orders from during the failure",
      "explanation": "Deleting orders without determining whether they are unprocessed or duplicates could result in the loss of valid orders."
    },
    {
      "id": "D",
      "text": "Distinguish orders saved during the failure from orders that should be reprocessed",
      "explanation": "This confirms the scope of the impact that the deployment rollback has on the data."
    },
    {
      "id": "E",
      "text": "Do not check monitoring metrics because the previous version has been restored",
      "explanation": "Even the previous version may not operate without problems in the current environment."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "The Orders API, which showed an anomaly in charge calculation, was rolled back to the previous version. Select two procedures that the operations team should use to confirm that the impact on users has been resolved.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy rollback and redeployment",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Verify the service after a rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
