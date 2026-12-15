## fund-testing-012
- locale: ja
- revision: 4
- correct: B,C
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 9a43846024c40feb4e07b898481e6f880a9a28b70e58bece40263c902257c4fe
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "検証環境を分け、共有する外部データベースでもテストごとに使用するレコードを分ける。",
      "explanation": "検証環境を分けても、参照先が同じ外部データベースならテスト同士が同じ行を変更できます。各テストが使うデータを分けると干渉を防げます。"
    },
    {
      "id": "B",
      "text": "全テストで同じ配送先レコードを共有し、実行順に任せる。",
      "explanation": "これは再現可能性を損ないます。別テストが同じデータを変更すると、偶発的な通過や失敗が生じます。"
    },
    {
      "id": "C",
      "text": "失敗時の後片付けを省略し、次の実行にも途中データを残す。",
      "explanation": "これは再現可能性を損ないます。残ったデータが次の実行条件を変えてしまいます。"
    },
    {
      "id": "D",
      "text": "準備、実行、後片付け、結果レポートをテスト手順へ含める。",
      "explanation": "同じ条件を再実行し、結果の証跡を残せる正しい設計です。"
    },
    {
      "id": "E",
      "text": "失敗時の入力、検証環境、ログを保存して原因調査に使う。",
      "explanation": "再現条件を保ち、次の調査と回帰テストに使える正しい対応です。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "品質担当者は、同じDBに書き込む結合テストとE2Eテストを並列で実行し、失敗したときに個別のテストを再現できるように設計します。この要件に対して誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Running parallel tests in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "IT/E2Eの副作用管理",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
