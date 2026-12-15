## fund-testing-008
- locale: zh-TW
- revision: 2
- correct: B,D
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 1527471415a5f2c3e69af8f0f33efefc5fdb5de9bd775c6e575e027dd1d85e89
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "使品質閘門判定為不合格，停止部署至下一個環境，並儲存 CodeBuild 報告。",
      "explanation": "必要檢查失敗或未達到閾值時，正確的處置是停止後續階段並保留證據。"
    },
    {
      "id": "B",
      "text": "為了遵守發布排程，只在這次降低涵蓋率閾值。",
      "explanation": "這是錯誤的。配合結果降低標準會使品質閘門失去意義。"
    },
    {
      "id": "C",
      "text": "檢查 CodeBuild buildspec 檔案中 reports 所指定的測試報告，並確認目標提交與執行環境。",
      "explanation": "將報告與執行條件建立關聯後，就能調查失敗率與原因趨勢。"
    },
    {
      "id": "D",
      "text": "刪除不合格的報告，只把重新執行成功作為成功依據。",
      "explanation": "這是錯誤的。刪除失敗報告會失去調查原因及驗證重新執行結果的依據。"
    },
    {
      "id": "E",
      "text": "修正原因後，在相同的必要條件下重新執行。",
      "explanation": "維持已定義的條件，就能讓判斷具備可重現性。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "發布負責人員在 CodeBuild 中偵測到必要的整合測試失敗與涵蓋率未達標。請選出在部署至生產環境前不正確的兩項處置。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeBuild 中的測試報告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "CodeBuild 報告的運用",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
