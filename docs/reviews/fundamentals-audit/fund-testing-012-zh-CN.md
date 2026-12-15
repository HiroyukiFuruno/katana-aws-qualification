## fund-testing-012
- locale: zh-CN
- revision: 4
- correct: B,C
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: b29832b34cfb224029dc5978fd431361b623c8c21fc06cf5449bc2dacb2e2040
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "分开验证环境，即使共享外部数据库，也为每个测试使用不同的记录。",
      "explanation": "即使分开验证环境，如果使用同一个外部数据库，各测试仍可能修改相同的行。分开各测试使用的数据可以防止相互干扰。"
    },
    {
      "id": "B",
      "text": "所有测试共享同一条配送地址记录，并依赖执行顺序。",
      "explanation": "这会损害可重现性。不同测试修改相同数据时，可能会出现偶然通过或失败。"
    },
    {
      "id": "C",
      "text": "失败时省略清理，并将中间数据留给下一次运行。",
      "explanation": "这会损害可重现性。残留数据会改变下一次运行的条件。"
    },
    {
      "id": "D",
      "text": "将准备、执行、清理和结果报告纳入测试步骤。",
      "explanation": "这是能够在相同条件下重新运行并保留结果证据的正确设计。"
    },
    {
      "id": "E",
      "text": "保存失败时的输入、验证环境和日志，并用于调查原因。",
      "explanation": "这是保留重现条件并将其用于后续调查和回归测试的正确做法。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "质量人员并行运行写入同一数据库的集成测试和 E2E 测试，并将其设计为在失败时能够单独重现各个测试。针对这一要求，请选择两项错误的做法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "在 AWS CodeBuild 中运行并行测试",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "IT/E2E 副作用管理",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
