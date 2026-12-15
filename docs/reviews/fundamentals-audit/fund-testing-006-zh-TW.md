## fund-testing-006
- locale: zh-TW
- revision: 2
- correct: A,E
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 4e8ed6537fdf17f4593104cd6734f674c629e0817f6955e2348cddac5ad8f1dc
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "隔離測試資料，並在失敗時儲存輸入、實際結果、提交記錄與驗證環境。",
      "explanation": "這能防止其他執行造成污染，並調查相同的失敗條件。"
    },
    {
      "id": "B",
      "text": "只用單元測試模擬來取代配送 API 的實際驗證與資料格式。",
      "explanation": "這無法確認實際的服務邊界，而確認實際服務邊界正是整合測試的目的。"
    },
    {
      "id": "C",
      "text": "每次失敗時，都將預期值調整為配送 API 的實際回應。",
      "explanation": "將預期值調整為實際結果後，就無法偵測違反契約的情況。"
    },
    {
      "id": "D",
      "text": "直接使用共用測試資料，並省略失敗後的清理。",
      "explanation": "其他執行可能會變更資料，因而造成偶然通過或失敗。"
    },
    {
      "id": "E",
      "text": "設計準備、執行與清理流程，並在實際邊界比較預期值。",
      "explanation": "在驗證實際邊界的同時，可以讓驗證環境與佐證保持可重複使用。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "測試人員正在調查連接訂單服務與配送 API 的整合測試中反覆發生的失敗。請選出兩種可進行可重現調查與驗證的正確做法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "包含外部邊界的重新執行",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
