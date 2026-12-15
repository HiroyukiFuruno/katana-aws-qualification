## fund-testing-009
- locale: zh-CN
- revision: 4
- correct: A,B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: eabe004d9e31c731f5616b7b12c614ad534bf96e3f3692a0054480e89429ca80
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "针对要推进到生产环境的候选提交运行必需的集成测试，并将测试成功作为是否发布的判断依据。",
      "explanation": "使用与发布候选相同提交的结果，可以确认该候选是否通过了必需的检查。"
    },
    {
      "id": "B",
      "text": "将测试结果原始数据输出到 Amazon S3，关联提交 SHA 与 CodeBuild 构建 ID，并保留到 90 天后的审计。",
      "explanation": "将结果与构建关联并保留后，即使 90 天后也能追踪已发布改动的测试结果。"
    },
    {
      "id": "C",
      "text": "即使候选提交的测试失败，只要前一个提交成功，也将候选提交推进到生产环境。",
      "explanation": "前一个提交的结果无法确认候选提交是否满足要求。"
    },
    {
      "id": "D",
      "text": "在审计当天只查看 CodeBuild 的标准测试报告即可。",
      "explanation": "标准报告会在创建 30 天后过期。"
    },
    {
      "id": "E",
      "text": "保存测试结果，但不将其与提交或构建关联。",
      "explanation": "无法追踪测试结果属于哪个候选提交。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "发布负责人使用 AWS CodeBuild 验证候选提交，以供暂存环境使用。只有必需的集成测试成功时才能推进到生产环境，并且要能在 90 天后的审计中确认哪个提交通过了测试。请选择两项同时满足这两个要求的处理方式。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild 中的测试报告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "晋级判断的证据",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
