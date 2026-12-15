## fund-cicd-012
- locale: en
- revision: 5
- correct: B,D
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: 57b596d058c8a935c6e72af8844104e126de13f7bdb70dff1300a6e91becaf1c
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Distribute the same tested artifacts to part of production and expand the release scope only when predefined criteria are met.",
      "explanation": "Using the same artifacts preserves consistency with the validation. Limiting the release scope makes it less likely that an incident will spread."
    },
    {
      "id": "B",
      "text": "To release as scheduled, raise the upper limit for the acceptable error rate after the criteria have been exceeded.",
      "explanation": "Relaxing the stop condition after observing the production rollout can leave users exposed to more errors than the team agreed to tolerate."
    },
    {
      "id": "C",
      "text": "Record the acceptance criteria, the responsible person when a failure occurs, the log storage location, and the rerun procedure in advance.",
      "explanation": "The decisions to stop and rerun can follow the same procedure even when the responsible person changes."
    },
    {
      "id": "D",
      "text": "Delete the failed test logs and the artifacts from the successfully running release before redistributing them.",
      "explanation": "This loses the records needed to investigate the cause and the artifacts that could be used for rollback."
    },
    {
      "id": "E",
      "text": "If the criteria are not met, stop expanding the release scope, fix the cause, and then test again under the same conditions.",
      "explanation": "The results can be checked against the same criteria, allowing a decision on whether to proceed again."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "Operations staff deploy new build artifacts to part of production and expand the release scope while using the same tested artifacts to limit the impact. Select two incorrect approaches to this deployment method.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy deployment configurations",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Operating a gradual rollout",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
