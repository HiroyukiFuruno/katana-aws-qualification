## fund-release-004
- locale: en
- revision: 3
- correct: A,C
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 7044c7805b8eb15e4ca2b00bbf6ff461d9fa0547b3488f2325f40b35efd5475d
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
      "text": "The observation period and the error-rate or response-time thresholds for stopping the rollout",
      "explanation": "This allows the team to agree in advance on how to evaluate the metrics."
    },
    {
      "id": "B",
      "text": "A policy to release the updated version to everyone at the scheduled time even if abnormalities occur",
      "explanation": "The defined safety conditions must take precedence over the release time."
    },
    {
      "id": "C",
      "text": "The operations and metrics to compare between the updated and previous versions",
      "explanation": "This makes it possible to see differences for the same operation, making failures in the updated version less likely to be missed than when looking only at overall averages."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "The person responsible for the Search API is releasing an updated version to some production requests. To detect abnormalities caused by the updated version early, select two things that should be decided before release.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configuring alarms and rollback for AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Abort conditions to decide before release",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
