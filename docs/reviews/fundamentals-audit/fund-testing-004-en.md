## fund-testing-004
- locale: en
- revision: 3
- correct: C,D
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: ef075663d8765120f822bd2f1e2f1efbdd283c1ce25683b910f3fdde8a43cb01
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Record the product, delivery destination, order time, and expected shipping charge in each test case.",
      "explanation": "Recording the inputs, time, and expected value allows the shipping charge to be rechecked under the same order conditions."
    },
    {
      "id": "B",
      "text": "Control the time used during the test and explicitly specify the time zone.",
      "explanation": "Aligning the time and time zone makes it possible to reproduce the conditions before and after the shipping-charge switch."
    },
    {
      "id": "C",
      "text": "Set the expected shipping charge to the value returned by the order API in that run.",
      "explanation": "An implementation error would also become part of the expected value, so it should be determined from the specification."
    },
    {
      "id": "D",
      "text": "When a test fails, record only the execution date and omit the order time and time zone.",
      "explanation": "The conditions cannot be reproduced."
    },
    {
      "id": "E",
      "text": "Run the order immediately before and immediately after the boundary as separate test cases.",
      "explanation": "This makes it easier to identify which side of the boundary failed."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "A test engineer for an online shopping site is validating a change to an order API in which shipping charges change at midnight Japan time. They want to reproduce the shipping charges when ordering the same product at 23:59:59 and at 00:00:01 on the following day after the change. Select two incorrect test designs.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Reproducible Tests",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
