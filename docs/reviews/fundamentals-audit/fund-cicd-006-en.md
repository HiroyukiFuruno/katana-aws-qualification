## fund-cicd-006
- locale: en
- revision: 4
- correct: A,D
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: 90ed077d1123a272f8fb7f648b0e24a6959535ab5bb78c03dfc279b3b0a5c9b3
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "This method is continuous deployment, which automatically deploys changes that have passed the defined quality gates.",
      "explanation": "A method that automatically deploys to production without human approval is continuous deployment."
    },
    {
      "id": "B",
      "text": "Because it is continuous delivery, it is always automatically deployed to production without human approval.",
      "explanation": "Delivery means that the release is in a releasable state; it does not necessarily mean automatic deployment to production."
    },
    {
      "id": "C",
      "text": "Because automatic deployment was selected, proceed to the next stage without recording quality-gate failures.",
      "explanation": "Even with automatic deployment, the next stage must be stopped when the quality gate is not met."
    },
    {
      "id": "D",
      "text": "Verify by identifier that the artifact deployed to production is the same as the artifact tested in the validation environment.",
      "explanation": "Regardless of the deployment method, the tested artifact and the deployed artifact can be traced."
    },
    {
      "id": "E",
      "text": "Rebuild a production artifact for each environmental difference, then deploy it automatically.",
      "explanation": "Rebuilding creates a difference from the tested artifact."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "The payments team automatically deploys tested artifacts all the way to production without human approval. Select two correct actions according to the passage.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Choosing a deployment method",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
