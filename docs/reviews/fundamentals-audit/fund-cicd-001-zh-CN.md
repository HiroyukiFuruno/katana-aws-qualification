## fund-cicd-001
- locale: zh-CN
- revision: 4
- correct: A
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: a5c604bb507da0dae4a4e8327efdaa3760e239750d49864aa5bf862d8c855e59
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "纳入提交，并自动运行构建和测试，以快速检查更改。",
      "explanation": "CI 以提交为起点执行构建和测试，并在早期阶段检测失败。"
    },
    {
      "id": "B",
      "text": "CI 成功后，生产环境的安全性就会得到无条件保证。",
      "explanation": "CI 成功表示规定的检查已成功，并不保证不存在所有生产环境风险。"
    },
    {
      "id": "C",
      "text": "只确认构建成功，并在部署到生产环境后再执行测试。",
      "explanation": "CI 会执行构建和测试，因此必须避免将失败传递到后续阶段。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "开发团队希望在收到订单 API 的提交后立即快速检查更改。请选择一个关于持续集成（CI）的正确说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CI 的作用",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
