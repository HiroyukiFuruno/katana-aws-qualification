## fund-cicd-001
- locale: ja
- revision: 4
- correct: A
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 72a6d8d1f918842f12d53571d63f9d0b8b69fd19c0f63f397389d7acce46eee4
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "コミットを取り込み、ビルドとテストを自動実行して変更を早く検査する。",
      "explanation": "CIはコミットを起点にビルドとテストを行い、失敗を早い段階で検出します。"
    },
    {
      "id": "B",
      "text": "CIが成功したら、本番の安全性が無条件に保証される。",
      "explanation": "CI成功は定めた検査の成功であり、全ての本番リスクを保証するものではありません。"
    },
    {
      "id": "C",
      "text": "ビルドの成功だけを確認し、テストは本番への配布後に実行する。",
      "explanation": "CIではビルドとテストを行い、失敗を後段へ流さないことが必要です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "開発チームは注文APIのコミットを受けた直後に、変更を早く検査したいと考えています。継続的インテグレーション（CI）の説明として正しいものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CIの役割",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
