## fund-release-003
- locale: en
- revision: 2
- correct: A,D
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 145f9f83ce70d0178d69666565a23a53dc8154f0180d0b7b790f1eb5c2b5a3fa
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
      "text": "Determine the percentage of requests to send to the updated version first",
      "explanation": "This is a condition for choosing a method that can limit the impact."
    },
    {
      "id": "B",
      "text": "Do not investigate compatibility even when the previous and updated versions use the same data",
      "explanation": "Compatibility of shared data is necessary regardless of the method."
    },
    {
      "id": "C",
      "text": "Even without monitoring, switch all users at once",
      "explanation": "Detecting abnormalities and limiting their impact becomes more difficult."
    },
    {
      "id": "D",
      "text": "Confirm the capacity for running environments in parallel and the rollback procedure",
      "explanation": "This allows you to assess whether a method that switches between environments is feasible."
    },
    {
      "id": "E",
      "text": "Assume that choosing a method enables automatic recovery from every failure",
      "explanation": "Problems with data or external dependencies must be checked separately."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "The operations team for a reservations API can use temporary additional capacity but wants to limit the impact on users if a new feature behaves abnormally. Select two actions to take when choosing a method.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS deployment controllers and strategies",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Choose a release method based on requirements",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
