## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: f333c01714e3c251fe4805d98d953d6a8ca8acb0fc5aff359823bcfb69a0c986
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "将经过验证的构件原样交付到生产环境",
  "prompt": "发布负责人将订单 API 在验证环境中通过测试的分发构件部署到生产环境。请选择一种在生产环境中使用经过验证的构件的方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "在生产环境中重新构建",
      "explanation": "这可能会导致与受测试构件产生差异。"
    },
    {
      "id": "B",
      "text": "仅引用“latest”标签",
      "explanation": "无法固定实际使用的构件。"
    },
    {
      "id": "C",
      "text": "将具有相同摘要或版本的构件分发到下一个环境",
      "explanation": "这样可以使受测试的构件与分发的构件保持一致。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline 构件",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "在不同环境之间提升同一个构件。",
    "concept": "提升"
  }
}
```
