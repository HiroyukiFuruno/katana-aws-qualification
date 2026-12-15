## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: en
- revision: 2
- correct: C
- asset SHA: 3f66f038ebebe1df6bc665407fc0b5546f188387cad221cb1cda5aa1bb12d987
- question SHA: 523553461383a4e8d90c53496204809acd46e30829a6e0322a8a5e095b1b9ed0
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "The operations team for the Orders API wants to verify the updated version using only 5% of production requests before switching everyone over. Choose one approach that directly meets this requirement.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Bulk task replacement",
      "explanation": "Replacing everything at once cannot limit the impact to the initial 5%."
    },
    {
      "id": "B",
      "text": "Simultaneous switch for all requests",
      "explanation": "There is no time to validate the actual traffic on a subset."
    },
    {
      "id": "C",
      "text": "Canary deployment",
      "explanation": "This sends only a portion of the requests to the updated version at first."
    },
    {
      "id": "D",
      "text": "Database backup",
      "explanation": "A backup prepares for restoration; it does not route traffic."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Amazon ECS deployment controllers and strategies",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Choose the traffic scope and switching strategy",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "This sends only a portion of the requests to the updated version at first.",
    "concept": "Distinguish replacing tasks from switching where user traffic is sent."
  }
}
```
