## fund-testing-004
- locale: zh-TW
- revision: 3
- correct: C,D
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: f2e24f5ec8b84dedea1185c5a07725bbcfb360de4e6c56dc71045cceb812234b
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "在每個測試案例中記錄商品、配送地址、下單時間和預期運費。",
      "explanation": "記錄輸入、時間和預期值後，可以在相同的下單條件下重新驗證運費。"
    },
    {
      "id": "B",
      "text": "控制測試中使用的時間，並明確指定時區。",
      "explanation": "統一時間和時區後，可以在運費切換前後重現相同條件。"
    },
    {
      "id": "C",
      "text": "將該次執行中訂單 API 傳回的值設定為預期運費。",
      "explanation": "實作錯誤也會被包含在預期值中，因此應根據規格決定預期值。"
    },
    {
      "id": "D",
      "text": "失敗時只記錄執行日期，不保留下單時間和時區。",
      "explanation": "無法重現測試條件。"
    },
    {
      "id": "E",
      "text": "將邊界前一刻和後一刻的訂單作為不同的測試案例執行。",
      "explanation": "更容易判斷失敗發生在邊界的哪一側。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "電子商務網站的測試人員正在驗證訂單 API 的修改，該 API 在日本時間午夜時會變更運費。他們希望在修改後重現同一商品分別於 23:59:59 和次日 00:00:01 下單時的運費。請選出兩項錯誤的測試設計。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "可重現測試",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
