## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: en
- revision: 4
- correct: D
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: a2aa8eb5959b5fcb1b14340a927d98b99cefd9be8bf75534820d8703de43bd37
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Before a canary rollout of an orders API, the operator decided that if the new version's order-completion rate fell below the lower bound, the rollout would stop and traffic would return to the previous version. After the new version processed 5% of production requests and enough requests had been observed for the decision, its completion rate fell below the lower bound. What should the operator do first? Select one.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Send all requests to the new version.",
      "explanation": "The stop condition has been met, so this would expose more users to the same problem."
    },
    {
      "id": "B",
      "text": "Stop monitoring the order-completion rate and continue the rollout.",
      "explanation": "Removing monitoring does not resolve the degraded completion rate."
    },
    {
      "id": "C",
      "text": "Stop the previous version and route all traffic to the new version.",
      "explanation": "This would remove the processing target needed to return to the previous version."
    },
    {
      "id": "D",
      "text": "Stop expanding the rollout and return requests to the previous version according to the predetermined procedure.",
      "explanation": "The predefined condition has been met, so this stops the impact from spreading."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Configuring alarms and rollback in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Set the conditions for expanding the release scope and aborting",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Because the abort conditions have been met, recovery can begin without expanding the impact.",
    "concept": "Decide the monitoring items, observation period, and abort conditions before the release."
  }
}
```
