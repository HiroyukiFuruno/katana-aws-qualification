## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: en
- revision: 2
- correct: C
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: fcf421506e37e65658a675965b0a704a1025de2ef69d50de5d2be4e9da45d73a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Deliver verified artifacts directly to production",
  "prompt": "A release manager deploys the distribution artifact for an order API that passed testing in the verification environment to production. Select one way to use the verified artifact in production.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Rebuild in production",
      "explanation": "This can create differences from the artifact that was tested."
    },
    {
      "id": "B",
      "text": "Refer only to the “latest” tag",
      "explanation": "The actual artifact cannot be fixed."
    },
    {
      "id": "C",
      "text": "Distribute the artifact with the same digest or version to the next environment",
      "explanation": "This ensures that the artifact tested and the artifact distributed are the same."
    }
  ],
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Promote the same artifact between environments.",
    "concept": "Promotion"
  }
}
```
