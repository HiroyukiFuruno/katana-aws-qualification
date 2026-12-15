## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 6280f794f8f292dbacb86845e7a02f6a39ee574317ce5fbba44bd7eb564dfe53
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "The updated version of the Orders API has a defect. The data format and dependencies have not changed, and the previous version is still running. Choose one action that will restore user operations most quickly.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Execute the rollback procedure to the previous version and verify actual order processing",
      "explanation": "Because compatibility has been confirmed, switching to the previous version is an available choice."
    },
    {
      "id": "B",
      "text": "Continue switching to the updated version until the investigation is complete",
      "explanation": "This is inappropriate because it expands the impact of the incident."
    },
    {
      "id": "C",
      "text": "Write back all orders just in case",
      "explanation": "There is no indication that the data needs to be written back."
    },
    {
      "id": "D",
      "text": "Stop only the monitoring notifications",
      "explanation": "Stopping notifications does not restore user operations."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Rollback and redeployment in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Choose rollback to the previous version and application of the fixed version",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Because compatibility has been confirmed, switching to the previous version is an available choice.",
    "concept": "Check compatibility with the data and dependencies before applying the previous version."
  }
}
```
