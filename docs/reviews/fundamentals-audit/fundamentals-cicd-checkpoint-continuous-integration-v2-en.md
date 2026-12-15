## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: en
- revision: 2
- correct: A
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: e1e063156d307be32cdee5c4750067b291ea283653b8bebb4a93d6e98604667e
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Integrate small changes and test immediately",
  "prompt": "Immediately after the development team registers a change, the automated tests for the order API fail. Select one action that should be taken as part of the continuous integration process.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Stop distribution to the next environment and rerun the same tests after making the fix",
      "explanation": "Stop the failure early and validate the fix."
    },
    {
      "id": "B",
      "text": "Ignore the failure and distribute to production",
      "explanation": "This conflicts with the purpose of CI."
    },
    {
      "id": "C",
      "text": "Delete the tests",
      "explanation": "Defects can no longer be detected."
    }
  ],
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "A CI failure stops the subsequent stages.",
    "concept": "CI"
  }
}
```
