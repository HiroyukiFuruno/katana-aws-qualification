## fund-release-006
- locale: en
- revision: 2
- correct: B,E
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 1e3e7c35cb004da3fef786697a3ba28cca8894d4133eff01c81dd52a89e90a71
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
      "text": "Separately check the delivery-registration success rates for the updated and previous versions",
      "explanation": "This makes it possible to find failures in processing that affect users."
    },
    {
      "id": "B",
      "text": "Conclude that there is no abnormality because the overall average is stable",
      "explanation": "Failures limited to one part cannot be detected from the overall average."
    },
    {
      "id": "C",
      "text": "Stop switching to the updated version if the failures meet the abort conditions",
      "explanation": "This makes it possible to investigate the cause without expanding the scope of the impact."
    },
    {
      "id": "D",
      "text": "Have the person responsible check the recovery procedure and the time when the abnormality began",
      "explanation": "This helps with recovery decisions and subsequent investigation."
    },
    {
      "id": "E",
      "text": "Exclude failed operations and continue the release until the success rate returns",
      "explanation": "Excluding failures from the aggregation hides their impact on users."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "The updated version of the Delivery API is processing part of the production traffic. The API’s overall average response time is stable, but delivery-registration failures have increased only for the updated version. Select two judgments that are incorrect in this situation.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuring alarms and rollback for AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Failures hidden by the overall average",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
