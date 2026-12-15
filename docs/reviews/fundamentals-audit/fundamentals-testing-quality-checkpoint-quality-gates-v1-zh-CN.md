## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: zh-CN
- revision: 3
- correct: A,C
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 2b4498195b10cf8871b3b244f5a352f54dea6a724753ce960e8a87b666c1018f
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "将测试结果作为进入下一步的条件",
  "prompt": "发布负责人使用包含必需类型检查和集成测试的质量门禁来决定是否部署到生产环境。请选择两个停止条件。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "一个必需的集成测试失败",
      "explanation": "必需检查失败就是停止条件。"
    },
    {
      "id": "B",
      "text": "可选说明文字的措辞略有不同",
      "explanation": "这不是明确规定的必需条件。"
    },
    {
      "id": "C",
      "text": "必需的类型检查失败，并且报告已保存",
      "explanation": "确认失败和证据后停止。"
    },
    {
      "id": "D",
      "text": "因为所有测试都成功，所以省略制品标识",
      "explanation": "测试成功与制品同一性是不同的条件。"
    }
  ],
  "source": {
    "label": "AWS CodeBuild 中的测试报告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "必需检查失败就是停止条件。确认失败和证据后停止。",
    "concept": "必需质量门禁"
  }
}
```
