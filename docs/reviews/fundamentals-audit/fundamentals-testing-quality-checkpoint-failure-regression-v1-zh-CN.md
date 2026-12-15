## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: zh-CN
- revision: 2
- correct: B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: ef957a5b85d4bf9740faa80484369321ccf83e03f5473ec1afc8789d1cd88e2c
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "复现失败，以便能够检测相同缺陷",
  "prompt": "开发人员在生产环境中确认了一个在输入边界值下导致计费金额错误的缺陷。修复后，请选择一个用于检测相同缺陷再次发生的步骤。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "删除日志并重写全部代码",
      "explanation": "这会丢失证据和可验证性。"
    },
    {
      "id": "B",
      "text": "固定最小输入，并在修复原因后添加回归测试",
      "explanation": "按复现、修复、通过回归测试固定的顺序，可以检测再次发生。"
    },
    {
      "id": "C",
      "text": "报告已修复，但不添加测试",
      "explanation": "无法检测相同条件下的再次发生。"
    },
    {
      "id": "D",
      "text": "将所有外部边界都进行模拟",
      "explanation": "这会掩盖实际的集成问题。"
    }
  ],
  "source": {
    "label": "AWS 持续集成指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "按复现、修复、通过回归测试固定的顺序，可以检测再次发生。",
    "concept": "防止回归的顺序"
  }
}
```
