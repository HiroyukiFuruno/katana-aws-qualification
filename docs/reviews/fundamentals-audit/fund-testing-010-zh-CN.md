## fund-testing-010
- locale: zh-CN
- revision: 2
- correct: C
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: f7d10ce1e4a4d79c9dbad030392819edcd314f403c54677dbdd63cbd02739e7d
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
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "不保存失败日志，只重新运行所有测试，就能找出原因。",
      "explanation": "如果没有日志或复现条件，就更难缩小原因范围。"
    },
    {
      "id": "B",
      "text": "即使相同输入的缺陷再次出现，也能仅凭人工记忆将其检测出来。",
      "explanation": "不能把缺陷复发的检测交给人的记忆。"
    },
    {
      "id": "C",
      "text": "将确认修复的输入和预期值加入 CI 的必需测试，在相同条件下自动检测是否复发。",
      "explanation": "将复现失败的输入加入每次变更都会执行的检查后，缺陷复发时就能发现它。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "开发人员修复了某个输入会导致计费金额错误的缺陷。请选择将失败的最小输入和预期值作为回归测试保留下来的一个目的。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild 中的测试报告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "回归测试的目的",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
