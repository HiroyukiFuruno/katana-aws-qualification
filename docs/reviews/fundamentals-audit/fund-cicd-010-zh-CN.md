## fund-cicd-010
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 240b8bd095cf5b35680bf898b0301c981583599c6956081652a0edb49caddcb0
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "仅凭执行过测试这一事实，无论结果如何都允许进入后续阶段的停止点。",
      "explanation": "质量门禁依据结果是否满足规定条件进行判断，而不是依据测试是否执行。"
    },
    {
      "id": "B",
      "text": "阻止不满足规定测试和通过标准的构件部署到下一个环境的停止点。",
      "explanation": "这是质量门禁的正确作用。"
    },
    {
      "id": "C",
      "text": "为了遵守计划时间，在未达标时当场降低阈值的机制。",
      "explanation": "未达标时毫无依据地降低条件，会使质量门禁失去意义。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "发布负责人根据验证环境的结果决定是否部署到生产环境。请选择一项关于质量门禁的正确说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 阶段",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "质量门禁的停止条件",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
