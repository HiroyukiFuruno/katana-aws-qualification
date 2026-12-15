## fund-cicd-008
- locale: en
- revision: 4
- correct: A,D
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: 7da9825dfe5ae675673b58dbecbcce31ab5df40dc27ca60fedf857697d738484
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
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Use only the release manager’s memory as the evidence linking the artifacts to the tests.",
      "explanation": "This is incorrect. It is not reproducible evidence."
    },
    {
      "id": "B",
      "text": "Save the source commit, the artifact version or digest, and the test results.",
      "explanation": "This is the correct action for associating the change, deployed artifact, and test results."
    },
    {
      "id": "C",
      "text": "Use the digest tested in the validation environment for the production deployment as well.",
      "explanation": "This is the correct action for keeping the tested artifact and the deployed artifact identical."
    },
    {
      "id": "D",
      "text": "Record a production artifact rebuilt for production as if it were the same as the tested artifact.",
      "explanation": "This is incorrect. The rebuilt artifact may differ from the tested artifact."
    },
    {
      "id": "E",
      "text": "Provide environment-specific endpoints as external configuration and do not change the artifact itself.",
      "explanation": "This is the correct action for handling environmental differences while maintaining the same artifact."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "An auditor verifies the correspondence between the artifacts deployed to production and the tests. Select two incorrect actions.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Tracking production artifacts",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
