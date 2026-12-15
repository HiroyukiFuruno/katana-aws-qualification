## fund-testing-010
- locale: ja
- revision: 2
- correct: C
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 7a25b380c0754baef5b9cca0e4845f3d0b2bd0e25639f0832aeca046ebb5c179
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "失敗のログを保存せず、テストをすべて実行し直すだけで原因が分かる。",
      "explanation": "ログや再現条件がなければ、原因を絞りにくくなります。"
    },
    {
      "id": "B",
      "text": "同じ入力の不具合が再発しても、手動の記憶だけで検出できるようにする。",
      "explanation": "再発の検出を人の記憶に任せることはできません。"
    },
    {
      "id": "C",
      "text": "修正を確認した入力と期待値をCIの必須テストに加え、同じ条件での再発を自動で検出する。",
      "explanation": "失敗を再現した入力を、変更のたびに実行される検査に加えると、不具合が戻ったときに発見できます。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "開発担当者は、ある入力で請求額が誤る不具合を修正しました。失敗した最小の入力と期待値を回帰テストとして残す目的を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "回帰testの目的",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
