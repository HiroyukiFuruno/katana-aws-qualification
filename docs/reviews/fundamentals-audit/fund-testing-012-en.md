## fund-testing-012
- locale: en
- revision: 4
- correct: B,C
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: d1527be8e9e89f537e9aa34cd5c39fe43b61a45cb991df9bf2ded4ecd175a489
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Separate the test environments and, even when sharing an external database, use different records for each test.",
      "explanation": "Even if the test environments are separated, tests can modify the same rows when they use the same external database. Separating the data used by each test prevents interference."
    },
    {
      "id": "B",
      "text": "Share the same delivery-address record across all tests and rely on the execution order.",
      "explanation": "This harms reproducibility. When different tests modify the same data, accidental passes or failures can occur."
    },
    {
      "id": "C",
      "text": "Skip cleanup after a failure and leave intermediate data for the next run.",
      "explanation": "This harms reproducibility. The remaining data changes the conditions of the next run."
    },
    {
      "id": "D",
      "text": "Include setup, execution, cleanup, and result reporting in the test procedure.",
      "explanation": "This is the correct design for rerunning the same conditions and preserving evidence of the results."
    },
    {
      "id": "E",
      "text": "Save the inputs, test environment, and logs from failures and use them to investigate the cause.",
      "explanation": "This is the correct response for preserving the reproduction conditions and using them in the next investigation and regression tests."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "A quality engineer runs integration tests and E2E tests in parallel that write to the same database, designing them so that individual tests can be reproduced when they fail. Select two incorrect actions for this requirement.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Running parallel tests in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Managing IT/E2E Side Effects",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
