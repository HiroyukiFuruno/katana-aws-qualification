## fund-testing-009
- locale: zh-TW
- revision: 4
- correct: A,B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 4fd6c0210c062c2c78844d26f75edca88defab8ca73b5ffc7431eb45f6166500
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "針對要推進到正式環境的候選提交執行必要的整合測試，並將測試成功作為是否發布的判斷依據。",
      "explanation": "使用與發布候選相同提交的結果，可以確認該候選是否通過必要的檢查。"
    },
    {
      "id": "B",
      "text": "將測試結果原始資料輸出到 Amazon S3，關聯提交 SHA 與 CodeBuild 建置 ID，並保留到 90 天後的稽核。",
      "explanation": "將結果與建置關聯並保留後，即使 90 天後也能追蹤已發布修改的測試結果。"
    },
    {
      "id": "C",
      "text": "即使候選提交的測試失敗，只要前一個提交成功，也將候選提交推進到正式環境。",
      "explanation": "前一個提交的結果無法確認候選提交是否符合要求。"
    },
    {
      "id": "D",
      "text": "在稽核當天只查看 CodeBuild 的標準測試報告即可。",
      "explanation": "標準報告會在建立 30 天後過期。"
    },
    {
      "id": "E",
      "text": "儲存測試結果，但不將其與提交或建置關聯。",
      "explanation": "無法追蹤測試結果屬於哪個候選提交。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "發布負責人使用 AWS CodeBuild 驗證候選提交，以供暫存環境使用。只有必要的整合測試成功時才能推進到正式環境，並且要能在 90 天後的稽核中確認哪個提交通過了測試。請選出兩項同時滿足這兩個要求的處理方式。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild 中的測試報告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "晉級判斷的佐證",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
