## fund-testing-006
- locale: zh-CN
- revision: 2
- correct: A,E
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 19f34e7e848168d911ca813814dede24f3a03b20e00d1da79e1c895653774da2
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "隔离测试数据，并在失败时保存输入、实际结果、提交记录和验证环境。",
      "explanation": "这可以防止其他运行造成污染，并调查相同的失败条件。"
    },
    {
      "id": "B",
      "text": "仅使用单元测试模拟来替代与配送 API 的实际身份验证和数据格式。",
      "explanation": "这无法确认实际的服务边界，而确认实际服务边界正是集成测试的目的。"
    },
    {
      "id": "C",
      "text": "每次失败时，都将预期值调整为配送 API 的实际响应。",
      "explanation": "将预期值调整为实际结果后，就无法检测违反契约的情况。"
    },
    {
      "id": "D",
      "text": "直接使用共享测试数据，并省略失败后的清理。",
      "explanation": "其他运行可能会更改数据，从而导致偶然通过或失败。"
    },
    {
      "id": "E",
      "text": "设计准备、执行和清理流程，并在实际边界比较预期值。",
      "explanation": "在验证实际边界的同时，可以保持验证环境和证据可重复使用。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "测试人员正在调查连接订单服务和配送 API 的集成测试中的间歇性失败。请选择两种能够进行可复现调查和验证的正确做法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "包含外部边界的重新运行",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
