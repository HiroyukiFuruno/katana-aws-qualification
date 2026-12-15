## fund-cicd-009
- locale: en
- revision: 4
- correct: B,E
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: bee71e4bbf90df020d408c1bbb0be4a1a47c87a1e75c74552adcaae15c72b82d
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Embed the URL for each environment and rebuild the production artifact.",
      "explanation": "Rebuilding creates a difference from the tested artifact."
    },
    {
      "id": "B",
      "text": "Provide the destination URL as external configuration and deploy the digest tested in the test environment to the next environment.",
      "explanation": "This handles environment differences without rebuilding the artifact and keeps the tested and deployed targets identical."
    },
    {
      "id": "C",
      "text": "Have an operator manually change the production destination each time without keeping a record.",
      "explanation": "This loses reproducibility and auditability."
    },
    {
      "id": "D",
      "text": "Using the “latest” tag means that the tested artifact does not need to be identified.",
      "explanation": "The “latest” tag alone cannot fix the exact artifact being deployed."
    },
    {
      "id": "E",
      "text": "Associate and store the source commit, artifact digest, and test results.",
      "explanation": "This is the correct action because it enables tracking of the change, artifact, and tests."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "You are deploying a web service whose destination URL differs between the test and production environments to the next environment without changing the same artifact. Select two correct actions.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Environment Differences and Promotion",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
