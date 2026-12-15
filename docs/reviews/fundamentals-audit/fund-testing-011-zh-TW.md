## fund-testing-011
- locale: zh-TW
- revision: 3
- correct: D
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 3bafd20378b28dc52cbf6df0ece8783fe224a1aeaefcabde4fafaaa73af92272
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "記錄請求輸入、實際 HTTP 回應、失敗時的日誌以及目標提交。",
      "explanation": "保留隔離原因和重現問題所需的條件。"
    },
    {
      "id": "B",
      "text": "縮小到使用相同輸入即可重現問題的最小測試，並根據日誌調查最先偏離預期的處理。",
      "explanation": "可以區分由錯誤鏈導致的後續錯誤和最初的異常。"
    },
    {
      "id": "C",
      "text": "在相同條件下執行前一個成功提交和目前提交，以調查修改的影響，修正後再加入相同條件的回歸測試。",
      "explanation": "統一執行條件後更容易調查修改的影響，並可透過回歸測試確認相同缺陷不會再次發生。"
    },
    {
      "id": "D",
      "text": "在調查原因前停用失敗的測試，讓 CI 通過。",
      "explanation": "這會使系統無法偵測失敗，也無法確認修改的影響。"
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "訂單 API 的開發人員修改了訂單完成處理，但 CI 整合測試中，一個正常情況下回傳 HTTP 201 的訂單請求卻回傳了 HTTP 500。前一個提交中的相同測試是成功的。請選出一項不適合用來調查原因並防止再次發生的處理方式。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "失敗證據的處理",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
