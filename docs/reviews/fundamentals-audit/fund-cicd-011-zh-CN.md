## fund-cicd-011
- locale: zh-CN
- revision: 4
- correct: A
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: ab69840223267968416c6fb69557184a4b2dc6ed2e40fa40b9cc47ab3a29c4b8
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
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "优先保证计划时间，部署到生产环境，然后再调查原因。",
      "explanation": "这是错误的。质量门禁未达标时，应停止部署到下一个环境，避免扩大影响。"
    },
    {
      "id": "B",
      "text": "停止部署到下一个环境，维持正常版本，并调查失败原因。",
      "explanation": "未达标时不要进入后续阶段，并保留正常版本和测试证据。"
    },
    {
      "id": "C",
      "text": "保持规定条件不变，修正后重新执行相同的测试。",
      "explanation": "正确的处理方式是先修正原因，再按照相同的质量门禁条件进行确认。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "验证环境中的必需测试失败，并且错误率也超过了质量门禁标准。请选择一项对于发布负责人来说错误的处理方式。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 阶段",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "验证环境未达到通过标准时",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
