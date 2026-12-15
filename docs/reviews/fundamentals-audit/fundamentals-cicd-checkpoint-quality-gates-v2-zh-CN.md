## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: d1da6f466b771d9d1ae912d20c4bbc8857570123d50d9a01f4c88a700405f39d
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "确定进入下一阶段的条件",
  "prompt": "发布负责人确认验证环境中的必需测试未达到通过标准。请选择下一步要采取的一项措施。",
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
      "text": "停止向下一个环境部署，保持正常版本并调查原因。",
      "explanation": "质量门禁是阻止未达标构件进入后续阶段的停止条件。"
    },
    {
      "id": "B",
      "text": "因为到了预定时间，所以继续部署到生产环境。",
      "explanation": "这忽略了未满足的条件。"
    },
    {
      "id": "C",
      "text": "不保留审计记录并降低标准。",
      "explanation": "这不是可复现的操作。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "如果未通过质量门禁，就停止并进行调查。",
    "concept": "质量门禁"
  }
}
```
