## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: en
- revision: 2
- correct: A
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: f96f277de46c4b9954ed8706aea52407250bb49c9a68a1e999a9cdf447724505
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Defining conditions for proceeding to the next stage",
  "prompt": "The release manager confirmed that the required tests in the validation environment did not meet the passing criteria. Select one action to take next.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Stop deployment to the next environment, keep the known-good version, and investigate the cause.",
      "explanation": "A quality gate is a stopping condition that prevents artifacts that do not meet the requirements from proceeding to later stages."
    },
    {
      "id": "B",
      "text": "Continue deployment to production because it is the scheduled time.",
      "explanation": "This ignores the unmet conditions."
    },
    {
      "id": "C",
      "text": "Lower the criteria without keeping an audit trail.",
      "explanation": "This is not a reproducible operation."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "If the quality gate is not met, stop and investigate.",
    "concept": "Quality gates"
  }
}
```
