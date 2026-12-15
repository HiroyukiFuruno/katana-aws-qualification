## fund-testing-009
- locale: en
- revision: 4
- correct: A,B
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 30965febe3eb3751bd6dcf4b3e421c85862c4ea1118c4f841283e583d0dd29ec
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Run the required integration tests for the candidate commit to be advanced to production, and use their success to decide whether to release it.",
      "explanation": "Using the result for the same commit as the release candidate verifies that the candidate passed the required checks."
    },
    {
      "id": "B",
      "text": "Output the raw test results to Amazon S3, associate the commit SHA with the CodeBuild build ID, and retain them through the audit 90 days later.",
      "explanation": "Keeping the results linked to the build allows the test results for the released change to be traced 90 days later as well."
    },
    {
      "id": "C",
      "text": "Even if the candidate commit's tests fail, advance the candidate to production if the immediately preceding commit succeeded.",
      "explanation": "The result for the previous commit cannot verify the candidate's requirements."
    },
    {
      "id": "D",
      "text": "On the day of the audit, it is sufficient to look only at CodeBuild's standard test report.",
      "explanation": "The standard report expires 30 days after it is created."
    },
    {
      "id": "E",
      "text": "Save the test results, but do not associate them with a commit or build.",
      "explanation": "You cannot trace which candidate the test results belong to."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "A release manager validates candidate commits for use in the staging environment with AWS CodeBuild. They must advance to production only when the required integration tests succeed, and must be able to determine during an audit 90 days later which commit passed the tests. Select two actions that satisfy both requirements.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Test Reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Evidence for Promotion Decisions",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
