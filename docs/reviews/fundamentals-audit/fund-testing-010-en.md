## fund-testing-010
- locale: en
- revision: 2
- correct: C
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: d2b0cec16acbd45ec443575ec55c9e43ede128bd058ad3ab07af988020883083
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Save no failure log and simply rerun all tests so that the cause can be determined.",
      "explanation": "Without logs or reproduction conditions, it becomes harder to narrow down the cause."
    },
    {
      "id": "B",
      "text": "Ensure that even if the same input defect recurs, it can be detected using only manual memory.",
      "explanation": "Recurrence detection cannot be left to human memory."
    },
    {
      "id": "C",
      "text": "Add the input and expected value that confirmed the fix to the CI required tests, and automatically detect recurrence under the same conditions.",
      "explanation": "Adding the input that reproduced the failure to checks run for every change makes it possible to find the defect if it returns."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "A developer fixed a defect that produced an incorrect billing amount for a particular input. Select one purpose of retaining the smallest failing input and expected value as a regression test.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Purpose of Regression Tests",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
