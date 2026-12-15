## fund-cicd-003
- locale: ja
- revision: 4
- correct: B,D
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 5f217d443dd3b21fad4880156868bb6cf47f1d7d12826a328149d92b713349a2
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "CIが成功したので、監視計画や次の品質ゲートを確認せず本番へ配布する。",
      "explanation": "CIの成功だけで本番の安全性は保証されず、次の配布条件を評価する必要があります。"
    },
    {
      "id": "B",
      "text": "定めた検査を通った候補として、次の品質ゲートと配布条件を評価する。",
      "explanation": "CI結果は後段の判断に使う検査証跡です。"
    },
    {
      "id": "C",
      "text": "検査結果を捨て、本番用に同じソースから手作業で再ビルドする。",
      "explanation": "検査結果との対応を失い、配布する成果物が変わる可能性があります。"
    },
    {
      "id": "D",
      "text": "失敗した検査は後段へ進めず、ログと変更を確認して修正後に再検査する。",
      "explanation": "失敗を早い段階で止め、同じ検査で修正を確認できます。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "リリース責任者が注文APIのCI結果を、次の環境へ配布するかの判断に使います。適切な対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CI結果の利用",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
