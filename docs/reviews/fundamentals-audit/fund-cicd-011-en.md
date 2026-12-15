## fund-cicd-011
- locale: en
- revision: 4
- correct: A
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: e24ad683f5ace9092b96fced2d9f940dc3b45ee5e4f489ca0dbfeb649370b4eb
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Prioritize the scheduled time, deploy to production, and investigate the cause afterward.",
      "explanation": "This is incorrect. When the quality gate is not met, stop deployment to the next environment without spreading the impact."
    },
    {
      "id": "B",
      "text": "Stop deployment to the next environment, maintain the known-good version, and investigate the cause of the failure.",
      "explanation": "When the criteria are not met, do not proceed to later stages; preserve the known-good version and the test evidence."
    },
    {
      "id": "C",
      "text": "Keep the defined conditions unchanged and rerun the same tests after making the correction.",
      "explanation": "The correct response is to fix the cause and then verify it under the same quality gate conditions."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "A required test failed in the test environment, and the error rate also exceeded the quality gate threshold. Select the one action that is incorrect for the release owner.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "When the Test Environment Fails to Meet the Passing Criteria",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
