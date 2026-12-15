## fund-testing-005
- locale: en
- revision: 2
- correct: B
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: fdb2948adc375b7fd166adebdeedfd11dc84e34840992ff0e5ae10120cd1462f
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Save the tax-inclusive amount after execution as the expected value for the next run.",
      "explanation": "If the expected value is created from the actual result, calculation defects cannot be detected."
    },
    {
      "id": "B",
      "text": "Fix the effective date and time, tax rate, tax-exclusive amount, and expected tax-inclusive amount from the specification.",
      "explanation": "Fixing the time-dependent inputs and expected value in advance allows the test to be rerun under the same conditions."
    },
    {
      "id": "C",
      "text": "Combine the boundary-date-and-time case with the normal-value cases and check only one case.",
      "explanation": "The boundary where the tax rate changes must be checked as a separate case."
    },
    {
      "id": "D",
      "text": "Do not record the input and actual result when a failure occurs; update only the time and rerun the test.",
      "explanation": "This loses the evidence needed to reproduce the conditions and investigate the cause."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "A developer is validating order calculations that include the date and time when the tax rate changes. Choose one correct way to make the test reproducible.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Testing a Tax Rate Change",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
