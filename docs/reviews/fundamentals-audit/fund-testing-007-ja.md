## fund-testing-007
- locale: ja
- revision: 2
- correct: B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: ad07050c31a71d462e8816ee6541757bc6cdc1e5f06e1a847aeebf212002038c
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "必須検査と合格基準を満たさない変更を、次の環境へ配布しない。",
      "explanation": "これは品質ゲートの正しい役割です。"
    },
    {
      "id": "B",
      "text": "テストを実行した事実だけで、結果に関わらず品質ゲートを通過させる。",
      "explanation": "これは誤りです。実行の有無ではなく、必須検査の結果と閾値で判定します。"
    },
    {
      "id": "C",
      "text": "品質ゲートには不合格時の停止条件と証跡の保存先を含める。",
      "explanation": "停止と調査を再現するための正しい設計です。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "リリース担当者は、検証環境の結果を基に本番へ配布するかを判断します。品質ゲートについて、誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "品質ゲートの定義",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
