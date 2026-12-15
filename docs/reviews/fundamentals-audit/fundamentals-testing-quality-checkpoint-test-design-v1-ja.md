## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 6a324d3351767906e19b9c9af2fa78bb64ec777fb335e7c32e653e816d77cb90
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "入力、前提、期待値を決めて再現できるようにする",
  "prompt": "開発担当者は、適用日時で税率が変わる計算を回帰検証します。再現性を高める組み合わせを2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "適用日時、税率、金額、期待値を固定する",
      "explanation": "同じ条件で再実行できます。"
    },
    {
      "id": "B",
      "text": "日時ごとの税率と期待値の対応表を固定する",
      "explanation": "時刻依存の分岐を再現できます。"
    },
    {
      "id": "C",
      "text": "期待値を実行結果から生成する",
      "explanation": "誤りを検出できません。"
    },
    {
      "id": "D",
      "text": "失敗時の入力と期待値を保存しない",
      "explanation": "再現に必要な情報が失われます。"
    }
  ],
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "同じ条件で再実行できます。 時刻依存の分岐を再現できます。",
    "concept": "再現可能な入力"
  }
}
```
