## fund-testing-008
- locale: ja
- revision: 2
- correct: B,D
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: d00f2a5da2c990d9dda9bc01a1778c53bcff6e1f4880211c022a30ef7e73d7b3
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "品質ゲートを不合格にして次の環境への配布を止め、CodeBuildレポートを保存する。",
      "explanation": "必須検査の失敗と閾値未達では後段を止め、証跡を残すのが正しい対応です。"
    },
    {
      "id": "B",
      "text": "リリース予定を守るため、カバレッジ閾値を今回だけ下げる。",
      "explanation": "これは誤りです。結果に合わせて基準を下げると品質ゲートの意味が失われます。"
    },
    {
      "id": "C",
      "text": "CodeBuild の buildspec ファイルで reports に指定したテストレポートを調べ、対象のコミットと実行環境を確認する。",
      "explanation": "レポートと実行条件を関連付けると、失敗率や原因の傾向を調査できます。"
    },
    {
      "id": "D",
      "text": "不合格のレポートを削除し、再実行だけを成功の根拠にする。",
      "explanation": "これは誤りです。失敗レポートを削除すると、原因と再実行の根拠が失われます。"
    },
    {
      "id": "E",
      "text": "原因を修正した後、同じ必須条件で再実行する。",
      "explanation": "定義済みの条件を維持すると、判断を再現できます。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "リリース担当者は、CodeBuildで必須の結合テスト失敗とカバレッジ未達を検出しました。本番への配布前の対応として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "CodeBuildレポートの運用",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
