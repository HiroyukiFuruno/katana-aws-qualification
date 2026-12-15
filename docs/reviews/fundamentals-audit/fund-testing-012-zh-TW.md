## fund-testing-012
- locale: zh-TW
- revision: 4
- correct: B,C
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: ceb1246712f0911884121147cf22d7fea2fa4e1bf6cf8e58589fec42a61b9f46
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "分開驗證環境，即使共用外部資料庫，也為每項測試使用不同的記錄。",
      "explanation": "即使分開驗證環境，如果使用相同的外部資料庫，各項測試仍可能修改相同的資料列。分開各項測試使用的資料即可防止互相干擾。"
    },
    {
      "id": "B",
      "text": "所有測試共用相同的配送地址記錄，並交由執行順序決定。",
      "explanation": "這會損害可重現性。不同測試修改相同資料時，可能發生偶然通過或失敗。"
    },
    {
      "id": "C",
      "text": "失敗時省略清理，並將中間資料留給下一次執行。",
      "explanation": "這會損害可重現性。殘留資料會改變下一次執行的條件。"
    },
    {
      "id": "D",
      "text": "將準備、執行、清理和結果報告納入測試程序。",
      "explanation": "這是能在相同條件下重新執行並保留結果證據的正確設計。"
    },
    {
      "id": "E",
      "text": "保存失敗時的輸入、驗證環境和日誌，並用於調查原因。",
      "explanation": "這是保留重現條件，並將其用於後續調查和回歸測試的正確做法。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "品質人員並行執行寫入同一資料庫的整合測試和 E2E 測試，並將其設計為在失敗時能夠個別重現各項測試。針對此要求，請選擇兩項錯誤的做法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "在 AWS CodeBuild 中執行平行測試",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "IT/E2E 副作用管理",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
