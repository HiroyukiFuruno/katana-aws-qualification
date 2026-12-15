## fund-testing-004
- locale: ja
- revision: 3
- correct: C,D
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 67529a24b4b88cc08762a4362347ae9890343d2447bc674b3ebc13ccd3ff44aa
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "商品、配送先、注文時刻、期待する送料を、それぞれのテストケースに記録する。",
      "explanation": "入力、時刻、期待値を記録すれば、同じ注文条件で送料を再検証できます。"
    },
    {
      "id": "B",
      "text": "テスト中に使う時刻を制御し、タイムゾーンを明示する。",
      "explanation": "時刻とタイムゾーンを揃えると、送料の切り替え前後を同じ条件で再現できます。"
    },
    {
      "id": "C",
      "text": "送料の期待値には、その回に注文APIが返した値を設定する。",
      "explanation": "実装の誤りも期待値に含まれるので、仕様から定める。"
    },
    {
      "id": "D",
      "text": "失敗時は実行日だけを記録し、注文時刻とタイムゾーンは残さない。",
      "explanation": "条件を再現できない。"
    },
    {
      "id": "E",
      "text": "直前と直後の注文を別のテストケースとして実行する。",
      "explanation": "どちらの境界で失敗したか特定しやすい。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "通販サイトのテスト担当者は、日本時間の午前0時を境に送料が変わる注文APIの改修を検証します。改修後も、23:59:59と翌日の00:00:01に同じ商品を注文したときの送料を再現したいと考えています。テストの設計として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "再現可能なテスト",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
