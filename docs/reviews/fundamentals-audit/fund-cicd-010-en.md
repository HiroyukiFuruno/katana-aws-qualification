## fund-cicd-010
- locale: en
- revision: 4
- correct: B
- asset SHA: ac28fbde0bcfc0a763a816f3f30b77d6e03fae9750ef63344c5d94afc84e342c
- question SHA: aecd218231b1cb77c06a638cbe6164f7875984638a25bc7e43b511304d6eac48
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
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "It is a stop point that allows progression to the next stage solely because the test was executed, regardless of the result.",
      "explanation": "A quality gate evaluates whether the result meets defined conditions, not merely whether the test was executed."
    },
    {
      "id": "B",
      "text": "It is a stop point that prevents artifacts that do not meet the defined tests and passing criteria from being deployed to the next environment.",
      "explanation": "This is the correct role of a quality gate."
    },
    {
      "id": "C",
      "text": "It is a mechanism that lowers the threshold on the spot when requirements are not met in order to keep the scheduled time.",
      "explanation": "Lowering conditions without justification when requirements are not met defeats the purpose of a quality gate."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "The release operator decides whether to deploy to production based on the results from the test environment. Select one correct description of a quality gate.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Quality Gate Stop Conditions",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
