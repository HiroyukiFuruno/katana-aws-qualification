## fund-testing-011
- locale: en
- revision: 3
- correct: D
- asset SHA: d07ea39f5df3a9185beb299964d469c8fff7166abeca35199ea8637c94e75ba6
- question SHA: 664e2a1e00e4762c3ba2575b05b0a8847e792d7d18a161c080f2b5183862c954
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Record the request input, the actual HTTP response, the logs from the failure, and the target commit.",
      "explanation": "This preserves the conditions needed to isolate and reproduce the cause."
    },
    {
      "id": "B",
      "text": "Narrow the investigation to the smallest test that reproduces the failure with the same input, and use the logs to investigate the first behavior that differed from expectations.",
      "explanation": "This distinguishes the first anomaly from subsequent errors caused by the chain of failures."
    },
    {
      "id": "C",
      "text": "Run the immediately preceding successful commit and the current commit under the same conditions to investigate the change's impact, then add a regression test under the same conditions after fixing it.",
      "explanation": "Matching the execution conditions makes the change's impact easier to investigate, and the regression test can verify that the same defect does not recur."
    },
    {
      "id": "D",
      "text": "Disable the failed test and make CI pass before investigating the cause.",
      "explanation": "This prevents the failure from being detected and does not verify the change's impact."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "A developer of an order API changed the order-finalization process, and an integration test in CI returned HTTP 500 for an order request that normally returns HTTP 201. The same test succeeded on the immediately preceding commit. Select one inappropriate action for investigating the cause and preventing recurrence.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Handling Failure Evidence",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
