## fund-cicd-004
- locale: en
- revision: 4
- correct: B,E
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: 2467ff2bd24379bcb1acdf694e3d84f562193d25249c90fe9f8e173cf0a4a645
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Continuous delivery keeps tested changes in a state where they can be released at any time.",
      "explanation": "This is the correct description of delivery."
    },
    {
      "id": "B",
      "text": "Continuous delivery is a method that always deploys automatically to production without human approval.",
      "explanation": "This is incorrect. Automatic deployment to production without human approval is continuous deployment."
    },
    {
      "id": "C",
      "text": "Continuous deployment is a method that automatically deploys changes that have passed the defined quality gates all the way to production.",
      "explanation": "This is the correct description of deployment."
    },
    {
      "id": "D",
      "text": "Manual approval is not a substitute for testing; it can serve as a decision point for reviewing impact and monitoring.",
      "explanation": "This correctly describes the role of approval in the prompt."
    },
    {
      "id": "E",
      "text": "If manual approval is added, builds and tests do not need to be run.",
      "explanation": "This is incorrect. Approval is not a substitute for automated checks."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "The release engineer chooses how to deploy the order API from the test environment to production. Choose two incorrect statements about continuous delivery and continuous deployment.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline approvals",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery and deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
