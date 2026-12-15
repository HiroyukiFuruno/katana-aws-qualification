## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 6ac3571807ad7e611d5c431313e2cda17a40d3759b4f2e33599f4af1f8159f07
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "确定输入、前提和预期值，以便能够复现",
  "prompt": "开发人员对税率会根据适用日期变化的计算进行回归验证。请选择两个能够提高可复现性的组合。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "固定适用日期、税率、金额和预期值",
      "explanation": "可以在相同条件下重新运行。"
    },
    {
      "id": "B",
      "text": "固定每个日期和时间对应的税率与预期值对照表",
      "explanation": "可以复现依赖时间的分支。"
    },
    {
      "id": "C",
      "text": "根据执行结果生成预期值",
      "explanation": "无法检测错误。"
    },
    {
      "id": "D",
      "text": "失败时不保存输入和预期值",
      "explanation": "复现所需的信息会丢失。"
    }
  ],
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "可以在相同条件下重新运行。可以复现依赖时间的分支。",
    "concept": "可复现的输入"
  }
}
```
