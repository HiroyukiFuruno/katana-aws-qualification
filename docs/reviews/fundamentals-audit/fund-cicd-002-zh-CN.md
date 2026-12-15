## fund-cicd-002
- locale: zh-CN
- revision: 4
- correct: C
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 16aee235e1a7408d8f84fa6b2080ee947b798fa556f270b436280948cdd93a6a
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "针对每个小提交运行相同的构建和测试。",
      "explanation": "更改与检查结果之间的距离越短，就越容易追踪原因。"
    },
    {
      "id": "B",
      "text": "发生失败时，检查日志、输入和更改内容，修复后重新运行相同的检查。",
      "explanation": "这是正确的做法：不要将失败传递到后续阶段，并在相同条件下进行确认。"
    },
    {
      "id": "C",
      "text": "不保留失败日志，先汇总数周的更改，再手动进行检查。",
      "explanation": "这是错误的做法。差异会变大，也会失去修复依据，因此无法缩小原因范围。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "修改了订单 API 的开发团队希望缩小集成期间失败的原因范围。请选择一个错误的做法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "追踪集成失败的原因",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
