## fund-testing-009
- locale: ja
- revision: 4
- correct: A,B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 7ed71d0c745e65176617320664300890e3c5b4db00a730d4d25666d549dfc526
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "本番へ進める候補コミットに対して必須の結合テストを実行し、その成功をリリース可否の判定に使う。",
      "explanation": "配布候補と同じコミットの結果を使うと、その候補が必須の検査に合格したか確かめられます。"
    },
    {
      "id": "B",
      "text": "テスト結果の生データをAmazon S3へ出力し、コミットSHAとCodeBuildのビルドIDを結び付け、90日後の監査まで保持する。",
      "explanation": "結果とビルドをひも付けて保持すれば、90日後も配布した変更の検査結果を追跡できます。"
    },
    {
      "id": "C",
      "text": "候補コミットのテストで失敗しても、直前のコミットが成功していれば候補を本番へ進める。",
      "explanation": "前のコミットの結果では候補の要件を確認できない。"
    },
    {
      "id": "D",
      "text": "監査当日にCodeBuildの標準テストレポートだけを見ればよい。",
      "explanation": "標準レポートは作成から30日後に期限切れになる。"
    },
    {
      "id": "E",
      "text": "テスト結果の保存は行うが、コミットやビルドと対応付けない。",
      "explanation": "どの候補の検査結果か追跡できない。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "リリース責任者は、ステージング環境で使う候補コミットをAWS CodeBuildで検証します。必須の結合テストが成功したときだけ本番へ進め、90日後の監査でもどのコミットが検査を通過したか確認できるようにします。この両方の要件を満たす対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "昇格判断の証跡",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
