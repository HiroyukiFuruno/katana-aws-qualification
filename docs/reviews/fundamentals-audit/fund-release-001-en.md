## fund-release-001
- locale: en
- revision: 2
- correct: A
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 6d3581bd7f84d181d9fa0111ac8600ce2f9549a0cdaea0a19b225b1d44a71c06
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
      "text": "As a canary deployment, process the remaining requests using the currently running version",
      "explanation": "You can verify the results of the updated version while keeping the initial release scope limited."
    },
    {
      "id": "B",
      "text": "Stop all instances of the currently running version before releasing the updated version",
      "explanation": "Stopping the currently running version means the remaining requests cannot be processed."
    },
    {
      "id": "C",
      "text": "With a rolling update, always replace all tasks simultaneously",
      "explanation": "With a rolling update, tasks are replaced sequentially."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "The person responsible for updating a payment API first sends some production requests to the updated version and validates the results. Select one correct description of this method.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS deployment controllers and strategies",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "A method for releasing to a small portion of traffic",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
