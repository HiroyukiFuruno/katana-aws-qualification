## fund-testing-010
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 7e778347bbf613598a8e48a6a307a1b81ae76bc310084d4dfb56607dbc04aaf1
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
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "不儲存失敗記錄，只重新執行所有測試，就能找出原因。",
      "explanation": "如果沒有記錄或重現條件，就更難縮小原因範圍。"
    },
    {
      "id": "B",
      "text": "即使相同輸入的缺陷再次發生，也能只靠人工記憶加以偵測。",
      "explanation": "不能把偵測再次發生交給人的記憶。"
    },
    {
      "id": "C",
      "text": "將確認修正的輸入與預期值加入 CI 的必要測試，在相同條件下自動偵測是否再次發生。",
      "explanation": "將重現失敗的輸入加入每次變更都會執行的檢查後，缺陷再次發生時就能發現。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "開發人員修正了某個輸入會導致計費金額錯誤的缺陷。請選出將失敗的最小輸入與預期值保留為回歸測試的一項目的。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild 中的測試報告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "回歸測試的目的",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
