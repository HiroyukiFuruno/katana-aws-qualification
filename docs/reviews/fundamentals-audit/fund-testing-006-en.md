## fund-testing-006
- locale: en
- revision: 2
- correct: A,E
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 3358a8149ad2c297355e9aecdfa4283a9c6df77112ee5689bdbf2a362c800364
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Isolate the test data and save the input, actual result, commit, and test environment when a failure occurs.",
      "explanation": "This prevents contamination from other runs and allows the same failure conditions to be investigated."
    },
    {
      "id": "B",
      "text": "Replace the delivery API’s actual authentication and data format with unit-test mocks only.",
      "explanation": "This cannot verify the actual service boundary, which is the purpose of an integration test."
    },
    {
      "id": "C",
      "text": "Every time the test fails, adjust the expected value to match the delivery API’s actual response.",
      "explanation": "Matching the expected value to the actual result prevents contract violations from being detected."
    },
    {
      "id": "D",
      "text": "Use shared test data as is and omit cleanup after a failure.",
      "explanation": "Other runs may change the data, causing accidental passes or failures."
    },
    {
      "id": "E",
      "text": "Design setup, execution, and cleanup, and compare the expected value at the actual boundary.",
      "explanation": "This keeps the test environment and evidence reusable while validating the actual boundary."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "A test engineer is investigating intermittent failures in an integration test connecting an order service and a delivery API. Choose two correct approaches for reproducible investigation and validation.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Rerunning Tests Across an External Boundary",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
