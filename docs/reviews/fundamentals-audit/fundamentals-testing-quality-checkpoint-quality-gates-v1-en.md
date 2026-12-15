## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: en
- revision: 3
- correct: A,C
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 92a8b5f8ac06604d2741ecde493e674ba1c9509cacafe4c7030530639531da57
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Use test results as conditions for proceeding to the next step",
  "prompt": "A release manager decides whether to deploy to production using quality gates that include required type checks and integration tests. Select two stop conditions.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "One required integration test fails",
      "explanation": "Failure of a required test is a stop condition."
    },
    {
      "id": "B",
      "text": "The wording of an optional description differs slightly",
      "explanation": "This is not an explicitly stated required condition."
    },
    {
      "id": "C",
      "text": "A required type check fails, and the report is saved",
      "explanation": "Stop after confirming the failure and the evidence."
    },
    {
      "id": "D",
      "text": "Skip artifact identification because all tests passed",
      "explanation": "Test success and artifact identity are separate conditions."
    }
  ],
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "Failure of a required test is a stop condition. Stop after confirming the failure and the evidence.",
    "concept": "Required quality gates"
  }
}
```
