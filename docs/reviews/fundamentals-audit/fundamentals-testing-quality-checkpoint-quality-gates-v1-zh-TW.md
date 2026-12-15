## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: zh-TW
- revision: 3
- correct: A,C
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: e3506837a644ced31db56f096ccef06c65474bf442846bdb007a18f515b4164a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "將測試結果作為進入下一步的條件",
  "prompt": "發布負責人使用包含必要型別檢查與整合測試的品質閘門，判斷是否部署至生產環境。請選擇兩個停止條件。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "一個必要的整合測試失敗",
      "explanation": "必要檢查失敗就是停止條件。"
    },
    {
      "id": "B",
      "text": "選用說明文字的措辭略有不同",
      "explanation": "這不是明確列出的必要條件。"
    },
    {
      "id": "C",
      "text": "必要的型別檢查失敗，且報告已儲存",
      "explanation": "確認失敗與佐證後停止。"
    },
    {
      "id": "D",
      "text": "因為所有測試都成功，所以省略成品識別",
      "explanation": "測試成功與成品同一性是不同的條件。"
    }
  ],
  "source": {
    "label": "AWS CodeBuild 中的測試報告",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "必要檢查失敗就是停止條件。確認失敗與佐證後停止。",
    "concept": "必要品質閘門"
  }
}
```
