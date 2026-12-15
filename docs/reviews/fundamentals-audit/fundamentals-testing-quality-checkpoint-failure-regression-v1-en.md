## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: en
- revision: 2
- correct: B
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 686bc3120e676bce30a0ce416bf95ca4719a80852fba23a235281c4456fc62b9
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Reproduce failures so the same defect can be detected",
  "prompt": "A developer confirmed in production a defect that produces an incorrect billing amount at an input boundary value. After fixing it, select one procedure for detecting recurrence of the same defect.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Delete the logs and rewrite all the code",
      "explanation": "This loses evidence and verifiability."
    },
    {
      "id": "B",
      "text": "Fix the minimum input and add a regression test after correcting the cause",
      "explanation": "You can detect recurrence by reproducing, fixing, and then locking it in with a regression test."
    },
    {
      "id": "C",
      "text": "Report that it has been fixed without adding a test",
      "explanation": "Recurrence under the same conditions cannot be detected."
    },
    {
      "id": "D",
      "text": "Mock all external boundaries",
      "explanation": "This hides actual integration problems."
    }
  ],
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "You can detect recurrence by reproducing, fixing, and then locking it in with a regression test.",
    "concept": "Order for preventing regressions"
  }
}
```
