## fund-testing-007
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: c24a9129c5a844f106e7f6d41ed6581d65e5385a88fda242636e8d7a9bd61d93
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
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "不要將未通過必要測試與通過標準的變更部署到下一個環境。",
      "explanation": "這是品質閘門的正確作用。"
    },
    {
      "id": "B",
      "text": "僅憑測試已執行這項事實，不論結果如何都讓品質閘門通過。",
      "explanation": "這是錯誤的。判定依據是必要測試的結果與閾值，而不是測試是否執行過。"
    },
    {
      "id": "C",
      "text": "品質閘門應包含失敗時的停止條件，以及稽核軌跡的儲存位置。",
      "explanation": "這是能夠重現停止與調查流程的正確設計。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "發行負責人根據驗證環境的結果，決定是否部署到生產環境。請選出一項關於品質閘門的錯誤敘述。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "定義品質閘門",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
