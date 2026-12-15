## fund-testing-008
- locale: zh-CN
- revision: 2
- correct: B,D
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: c6fdbe07391deec8812e7d7e704f9db0af19de0bff76bb777ad71fff858ee235
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "使质量门禁不通过，停止向下一个环境部署，并保存 CodeBuild 报告。",
      "explanation": "必需检查失败或未达到阈值时，正确的做法是停止后续阶段并保留证据。"
    },
    {
      "id": "B",
      "text": "为了遵守发布计划，仅这一次降低覆盖率阈值。",
      "explanation": "这是错误的。根据结果降低标准会使质量门禁失去意义。"
    },
    {
      "id": "C",
      "text": "检查 CodeBuild buildspec 文件中 reports 下指定的测试报告，并确认目标提交和执行环境。",
      "explanation": "将报告与执行条件关联起来，就可以调查失败率和原因趋势。"
    },
    {
      "id": "D",
      "text": "删除未通过的报告，只把重新运行成功作为成功依据。",
      "explanation": "这是错误的。删除失败报告会失去调查原因和验证重新运行结果的依据。"
    },
    {
      "id": "E",
      "text": "修复原因后，在相同的必需条件下重新运行。",
      "explanation": "保持已定义的条件不变，就能使判断具有可重复性。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "发布负责人在 CodeBuild 中检测到必需的集成测试失败和覆盖率未达标。请选择在部署到生产环境之前不正确的两项应对措施。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeBuild 中的测试报告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "CodeBuild 报告的运用",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
