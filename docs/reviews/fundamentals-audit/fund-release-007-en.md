## fund-release-007
- locale: en
- revision: 2
- correct: A
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 8bfce43e78b6521b3329cf3f26c7e20b49c87a068bac4ea138260582eb8acffb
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
      "text": "Redeploy the application from before the failure",
      "explanation": "This operation returns to the previous execution configuration."
    },
    {
      "id": "B",
      "text": "Deploy fixes while keeping the current version",
      "explanation": "This is a way to release a corrected version, not an operation that returns to the previous version."
    },
    {
      "id": "C",
      "text": "Delete the error logs",
      "explanation": "The application version remains unchanged, and the failure is not resolved."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "The updated version of the Inventory API caused a failure. It has been confirmed that the current data can be read using the previous version. Select one operation that constitutes a rollback.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy rollback and redeployment",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Meaning of rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
