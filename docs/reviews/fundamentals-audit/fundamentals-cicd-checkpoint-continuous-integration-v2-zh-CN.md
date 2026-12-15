## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: f85beb23d95104373cff38f11a631d2105c727b84d59a07b90a1a3bd037a6f3f
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "小步集成变更并立即测试",
  "prompt": "开发团队注册变更后，订单 API 的自动化测试立即失败。请选择一项作为持续集成流程中应采取的措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "停止向下一个环境分发，并在修复后重新运行相同的测试",
      "explanation": "尽早停止失败，并验证修复结果。"
    },
    {
      "id": "B",
      "text": "忽略失败并分发到生产环境",
      "explanation": "这违背了 CI 的目的。"
    },
    {
      "id": "C",
      "text": "删除测试",
      "explanation": "将无法再检测缺陷。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "CI 失败会停止后续阶段。",
    "concept": "CI"
  }
}
```
