## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: en
- revision: 3
- correct: A,B
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 61aefa50153dadeb86a295c23070ad5b49576cccabcaa0e74b94248dea98c565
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Set inputs, assumptions, and expected values so the test can be reproduced",
  "prompt": "A developer regression-tests a calculation in which the tax rate changes based on the effective date. Select two combinations that improve reproducibility.",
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
      "text": "Fix the effective date, tax rate, amount, and expected value",
      "explanation": "You can rerun it under the same conditions."
    },
    {
      "id": "B",
      "text": "Fix the mapping table between the tax rate and expected value for each date and time",
      "explanation": "You can reproduce time-dependent branches."
    },
    {
      "id": "C",
      "text": "Generate the expected value from the execution result",
      "explanation": "Errors cannot be detected."
    },
    {
      "id": "D",
      "text": "Do not save the inputs and expected values when a failure occurs",
      "explanation": "Information needed for reproduction is lost."
    }
  ],
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "You can rerun it under the same conditions. You can reproduce time-dependent branches.",
    "concept": "Reproducible inputs"
  }
}
```
