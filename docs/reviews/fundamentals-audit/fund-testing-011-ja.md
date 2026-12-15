## fund-testing-011
- locale: ja
- revision: 3
- correct: D
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 92f2d33ad97c846ff0c1568ceeb6f907c2d0965399b9968a500e265e7ee6124b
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "リクエストの入力、実際のHTTP応答、失敗時のログ、対象コミットを記録する。",
      "explanation": "原因の切り分けと再現に必要な条件を残す。"
    },
    {
      "id": "B",
      "text": "同じ入力で再現する最小のテストに絞り、ログから最初に想定と異なる処理を調べる。",
      "explanation": "連鎖的に生じた後続エラーと最初の異常を区別できる。"
    },
    {
      "id": "C",
      "text": "直前の成功コミットと今回のコミットを同じ条件で実行して変更の影響を調べ、修正後に同じ条件の回帰テストを追加する。",
      "explanation": "実行条件を揃えると変更の影響を調べやすくなり、回帰テストで同じ不具合の再発を確認できる。"
    },
    {
      "id": "D",
      "text": "原因を調べる前に失敗したテストを無効にしてCIを通過させる。",
      "explanation": "失敗を検出できなくなり、変更の影響は確認できない。"
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "注文APIの開発担当者が注文確定の処理を変更し、CIの結合テストで、正常時はHTTP 201を返す注文リクエストにHTTP 500が返りました。直前のコミットでは同じテストが成功しています。原因を調べ、再発を防ぐための対応として不適切なものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "失敗証跡の扱い",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
