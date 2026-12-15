## fund-testing-004
- locale: zh-CN
- revision: 3
- correct: C,D
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 756af325f41b81e50886e336206dfdde180f310c31fe866eb1f12f2c5b83be5f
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "在每个测试用例中记录商品、配送地址、下单时间和预期运费。",
      "explanation": "记录输入、时间和预期值后，可以在相同的下单条件下重新验证运费。"
    },
    {
      "id": "B",
      "text": "控制测试中使用的时间，并明确指定时区。",
      "explanation": "统一时间和时区后，可以在运费切换前后重现相同条件。"
    },
    {
      "id": "C",
      "text": "将该次运行中订单 API 返回的值设置为预期运费。",
      "explanation": "实现错误也会被包含在预期值中，因此应根据规格确定预期值。"
    },
    {
      "id": "D",
      "text": "失败时只记录执行日期，不保留下单时间和时区。",
      "explanation": "无法重现测试条件。"
    },
    {
      "id": "E",
      "text": "将边界前一刻和后一刻的订单作为不同的测试用例执行。",
      "explanation": "更容易确定失败发生在边界的哪一侧。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "电商网站的测试人员正在验证订单 API 的改动，该 API 在日本时间午夜时会改变运费。他们希望在改动后重现同一商品分别于 23:59:59 和次日 00:00:01 下单时的运费。请选择两项错误的测试设计。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "可复现测试",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
