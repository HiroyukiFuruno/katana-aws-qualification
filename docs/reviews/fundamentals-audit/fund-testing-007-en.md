## fund-testing-007
- locale: en
- revision: 2
- correct: B
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: d87ef21d02a8582f1af155d7c276e1c0c36690685141120312ffb286058fa062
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
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Do not deploy changes that fail to meet the required tests and passing criteria to the next environment.",
      "explanation": "This is the correct role of a quality gate."
    },
    {
      "id": "B",
      "text": "Allow the quality gate to pass based solely on the fact that the tests were run, regardless of the results.",
      "explanation": "This is incorrect. The decision is based on the results and thresholds of the required tests, not on whether they were run."
    },
    {
      "id": "C",
      "text": "A quality gate should include the stopping condition for failures and the location where the audit trail is stored.",
      "explanation": "This is the correct design for reproducing stoppage and investigation."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "The release manager decides whether to deploy to production based on the results from the validation environment. Select one incorrect statement about quality gates.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Defining quality gates",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
