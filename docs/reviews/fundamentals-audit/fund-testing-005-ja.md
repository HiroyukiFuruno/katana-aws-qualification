## fund-testing-005
- locale: ja
- revision: 2
- correct: B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: dbdf0e307acd2eb578ded227f6c0f0fb206f591e9031f1a23b4b981d0755c057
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "実行後の税込額を次回の期待値として保存する。",
      "explanation": "期待値を実結果から作ると、計算の不具合を検出できません。"
    },
    {
      "id": "B",
      "text": "適用日時、税率、税抜金額、期待税込額を仕様から固定する。",
      "explanation": "時刻を含む入力と期待値を先に固定すると、同じ条件で再実行できます。"
    },
    {
      "id": "C",
      "text": "境界日時のケースを通常値に統合し、1件だけを確認する。",
      "explanation": "税率が切り替わる境界は別ケースとして確認する必要があります。"
    },
    {
      "id": "D",
      "text": "失敗時の入力と実結果を記録せず、時刻だけを更新して再実行する。",
      "explanation": "再現条件と原因調査の証跡を失います。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "開発担当者は、税率が切り替わる日時を含む注文計算を検証します。再現可能にする対応として正しいものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "税率変更のテスト",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
