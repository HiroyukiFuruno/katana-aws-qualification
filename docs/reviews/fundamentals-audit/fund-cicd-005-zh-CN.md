## fund-cicd-005
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 8d3544c637c40fabfe858b9e755cd364b2017024d41465ad98b8e7eb4cd41a69
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "使自动化测试变得不必要，仅凭审批人的印象继续推进。",
      "explanation": "手动审批不能替代自动化测试。"
    },
    {
      "id": "B",
      "text": "确认变更影响、变更窗口和监控计划后，再判断是否继续推进。",
      "explanation": "可以将手动审批用作部署前负责任的决策点。"
    },
    {
      "id": "C",
      "text": "审批后重新构建生产环境专用的构件。",
      "explanation": "这不是审批的目的，因为这样会与经过测试的构件产生差异。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "发布负责人将验证环境中经过测试的 Web 应用部署到生产环境。请选择一项手动审批的适当用法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 审批",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "生产前审批",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
