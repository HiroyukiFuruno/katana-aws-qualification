## fund-testing-008
- locale: en
- revision: 2
- correct: B,D
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 946c5858c3242a0c49da104cd9d629c422b89c29d9556903c0106bf3cdbbab68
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Fail the quality gate, stop deployment to the next environment, and save the CodeBuild report.",
      "explanation": "When required checks fail and thresholds are not met, the correct response is to stop subsequent stages and preserve the evidence."
    },
    {
      "id": "B",
      "text": "Lower the coverage threshold only this time to meet the release schedule.",
      "explanation": "This is incorrect. Lowering the standard to match the result defeats the purpose of the quality gate."
    },
    {
      "id": "C",
      "text": "Inspect the test reports specified under reports in the CodeBuild buildspec file, and confirm the target commit and execution environment.",
      "explanation": "Associating the reports with the execution conditions makes it possible to investigate failure rates and cause trends."
    },
    {
      "id": "D",
      "text": "Delete the failed report and use only a rerun as evidence of success.",
      "explanation": "This is incorrect. Deleting the failure report removes the basis for investigating the cause and validating the rerun."
    },
    {
      "id": "E",
      "text": "After fixing the cause, rerun the tests under the same required conditions.",
      "explanation": "Maintaining the defined conditions makes the decision reproducible."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "A release manager detected a required integration test failure and insufficient coverage in CodeBuild. Select two actions that are incorrect before deploying to production.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Operating CodeBuild Reports",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
