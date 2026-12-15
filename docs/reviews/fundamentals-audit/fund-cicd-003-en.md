## fund-cicd-003
- locale: en
- revision: 4
- correct: B,D
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: 4cbdc7d65dc7eff8bd9def286df756a002b77ca8d1a85e403b9d673206250210
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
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
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Because CI succeeded, deploy to production without checking the monitoring plan or the next quality gate.",
      "explanation": "CI success alone does not guarantee production safety; the next deployment conditions must be evaluated."
    },
    {
      "id": "B",
      "text": "Evaluate the next quality gate and deployment conditions for the candidate that passed the defined checks.",
      "explanation": "CI results are test evidence used for downstream decisions."
    },
    {
      "id": "C",
      "text": "Discard the test results and manually rebuild from the same source for production.",
      "explanation": "This breaks the correspondence with the test results and could change the artifact being deployed."
    },
    {
      "id": "D",
      "text": "Do not allow failed checks to proceed downstream; review the logs and changes, fix the issue, and rerun the checks.",
      "explanation": "This stops failures early and verifies the fix using the same checks."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "The release manager uses the CI results for the order API to decide whether to deploy it to the next environment. Choose two appropriate actions.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Using CI Results",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
