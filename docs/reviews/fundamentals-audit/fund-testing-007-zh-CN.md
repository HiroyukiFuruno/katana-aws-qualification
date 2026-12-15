## fund-testing-007
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 120838471cb47ad307afbbc2c3833076753d0b490272df015eb20a5895b52702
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
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "不要将未通过必需测试和通过标准的变更部署到下一个环境。",
      "explanation": "这是质量门禁的正确作用。"
    },
    {
      "id": "B",
      "text": "仅凭测试已执行这一事实，不论结果如何，都让质量门禁通过。",
      "explanation": "这是错误的。判定依据是必需测试的结果和阈值，而不是测试是否执行过。"
    },
    {
      "id": "C",
      "text": "质量门禁应包含失败时的停止条件以及审计记录的保存位置。",
      "explanation": "这是能够复现停止和调查过程的正确设计。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "发布负责人根据验证环境的结果决定是否部署到生产环境。请选择一项关于质量门禁的错误陈述。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "定义质量门禁",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
