## fund-testing-011
- locale: zh-CN
- revision: 3
- correct: D
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 1d91dab3f2010784bdeef036ff0bd1d327c54b7442521036e630e55c14262345
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "记录请求输入、实际 HTTP 响应、失败时的日志以及目标提交。",
      "explanation": "保留隔离原因和重现问题所需的条件。"
    },
    {
      "id": "B",
      "text": "缩小到使用相同输入即可重现问题的最小测试，并根据日志调查最先偏离预期的处理。",
      "explanation": "可以区分由错误链条导致的后续错误和最初的异常。"
    },
    {
      "id": "C",
      "text": "在相同条件下运行前一个成功提交和当前提交以调查改动的影响，修复后再添加相同条件的回归测试。",
      "explanation": "统一执行条件后更容易调查改动的影响，并可通过回归测试确认同一缺陷不会再次发生。"
    },
    {
      "id": "D",
      "text": "在调查原因前禁用失败的测试，让 CI 通过。",
      "explanation": "这样会无法检测到失败，也无法确认改动的影响。"
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "订单 API 的开发人员修改了订单完成处理，但 CI 集成测试中，一个正常情况下返回 HTTP 201 的订单请求却返回了 HTTP 500。前一个提交中的同一测试是成功的。请选择一项不适合用于调查原因并防止再次发生的处理方式。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "失败证据的处理",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
