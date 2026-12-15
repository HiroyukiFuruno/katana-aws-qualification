## fund-testing-006
- locale: ja
- revision: 2
- correct: A,E
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 05c6ec3ed6ecd3e852ea88a178636f7b47dc94ef51bbd8d0bda56ec1d3389330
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "テストデータを隔離し、失敗時の入力、実結果、コミット、検証環境を保存する。",
      "explanation": "別実行による汚染を防ぎ、同じ失敗条件を調査できます。"
    },
    {
      "id": "B",
      "text": "配送APIとの実際の認証とデータ形式は、単体テストのモックだけで置き換える。",
      "explanation": "結合テストの目的である実際のサービス境界を確認できません。"
    },
    {
      "id": "C",
      "text": "失敗するたびに期待値を配送APIの実応答へ合わせる。",
      "explanation": "期待値を実結果へ合わせると、契約違反を検出できません。"
    },
    {
      "id": "D",
      "text": "共有テストデータをそのまま使い、失敗時の後片付けを省略する。",
      "explanation": "他の実行がデータを変えるため、偶発的な通過や失敗が起こります。"
    },
    {
      "id": "E",
      "text": "準備、実行、後片付けを設計し、実際の境界で期待値を比較する。",
      "explanation": "実際の境界を検証しながら、検証環境と証跡を再利用可能に保てます。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "テスト担当者は、注文サービスと配送APIを結ぶ結合テストの断続的な失敗を調査します。再現可能な調査と検証として正しいものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "外部境界を含む再実行",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
