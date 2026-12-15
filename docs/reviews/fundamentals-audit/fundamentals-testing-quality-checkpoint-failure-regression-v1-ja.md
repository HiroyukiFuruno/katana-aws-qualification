## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: ja
- revision: 2
- correct: B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: b13646173d368dd7d09b13dc6899072f29d5637a7b033100b603266fea4b676c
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "失敗を再現し、同じ不具合を検出できるようにする",
  "prompt": "開発担当者が、入力の境界値で請求額を誤る不具合を本番で確認しました。修正後、同じ不具合の再発を検出するまでの手順を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "ログを削除して全コードを書き換える",
      "explanation": "証跡と検証可能性を失います。"
    },
    {
      "id": "B",
      "text": "最小入力を固定し、原因修正後に回帰テストを追加する",
      "explanation": "再現、修正、回帰固定の順で再発を検出できます。"
    },
    {
      "id": "C",
      "text": "修正済みと報告してテストを追加しない",
      "explanation": "同じ条件の再発を検出できません。"
    },
    {
      "id": "D",
      "text": "外部境界をすべてモックにする",
      "explanation": "実際の統合問題を隠します。"
    }
  ],
  "source": {
    "label": "AWS continuous integration guidance",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "再現、修正、回帰固定の順で再発を検出できます。",
    "concept": "回帰防止の順序"
  }
}
```
