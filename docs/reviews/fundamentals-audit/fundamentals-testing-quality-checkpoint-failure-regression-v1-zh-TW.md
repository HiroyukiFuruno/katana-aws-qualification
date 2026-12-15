## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 8759bf34182173e307be7e922d6821fd3d0c84ac11232ab593c422f0f22cb25a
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "重現失敗，以便能夠偵測相同缺陷",
  "prompt": "開發人員在生產環境中確認了一個在輸入邊界值下造成計費金額錯誤的缺陷。修正後，請選擇一個用來偵測相同缺陷再次發生的程序。",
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
      "text": "刪除日誌並重寫所有程式碼",
      "explanation": "這會失去佐證與可驗證性。"
    },
    {
      "id": "B",
      "text": "固定最小輸入，並在修正原因後新增回歸測試",
      "explanation": "依序進行重現、修正，再以回歸測試固定，即可偵測再次發生。"
    },
    {
      "id": "C",
      "text": "報告已修正，但不新增測試",
      "explanation": "無法偵測相同條件下再次發生的情況。"
    },
    {
      "id": "D",
      "text": "將所有外部邊界都設為模擬",
      "explanation": "這會掩蓋實際的整合問題。"
    }
  ],
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "依序進行重現、修正，再以回歸測試固定，即可偵測再次發生。",
    "concept": "防止回歸的順序"
  }
}
```
