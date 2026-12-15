## fund-testing-005
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 3dbe1bfa21dd2de81111f65d77635f2abf20bbf0db8815d14dee2d599384717a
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "将执行后的含税金额保存为下一次运行的预期值。",
      "explanation": "如果根据实际结果创建预期值，就无法检测计算缺陷。"
    },
    {
      "id": "B",
      "text": "根据规范固定适用日期和时间、税率、不含税金额以及预期含税金额。",
      "explanation": "预先固定包含时间的输入和预期值后，就可以在相同条件下重新运行。"
    },
    {
      "id": "C",
      "text": "将边界日期和时间的案例合并到通常值中，只确认一个案例。",
      "explanation": "税率切换的边界必须作为单独的案例进行确认。"
    },
    {
      "id": "D",
      "text": "失败时不记录输入和实际结果，只更新时间后重新运行。",
      "explanation": "这会丢失复现条件和调查原因所需的证据。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "开发人员正在验证包含税率切换日期和时间的订单计算。请选择一种能够使测试可复现的正确做法。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "税率变更测试",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
