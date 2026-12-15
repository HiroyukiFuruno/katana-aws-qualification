## fund-release-005
- locale: en
- revision: 3
- correct: B,C
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 350e48c49e1c0ea6821c774982de4c257668e0bae3a1e92677faa110e7f056e8
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
      "text": "Do not expand the rollout; check the logs and measurement path and measure the new version's completion rate again.",
      "explanation": "Once measurement is restored, the operator can determine whether the condition for gradual expansion is met."
    },
    {
      "id": "B",
      "text": "Because the new version's completion rate is not recorded, conclude that it is not below the lower bound.",
      "explanation": "Without a measurement, the rate cannot be compared with the lower bound."
    },
    {
      "id": "C",
      "text": "If the overall order-completion rate is at or above the lower bound, assume the new version also meets it and switch the rest of the traffic.",
      "explanation": "The new version handles only 5% of requests, so failures in it can be hidden by successful requests handled by the previous version."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "The operator updating an orders API sent 5% of production requests to the new version. Logs confirm that the new version is processing requests, but its order-completion rate cannot be measured. Expanding the rollout requires the new version's completion rate to be at or above a predefined lower bound. Which two decisions are incorrect?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuring alarms and rollback for AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "When monitoring data is insufficient",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
