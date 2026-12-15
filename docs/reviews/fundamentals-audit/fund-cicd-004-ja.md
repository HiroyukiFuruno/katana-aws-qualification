## fund-cicd-004
- locale: ja
- revision: 4
- correct: B,E
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 12d6a463d87b71345b87667a9074b0fd46b307a905585d3def81de18fde7c342
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "継続的デリバリーは、検査済み変更をいつでもリリースできる状態に保つ。",
      "explanation": "これはdeliveryの正しい説明です。"
    },
    {
      "id": "B",
      "text": "継続的デリバリーは、必ず人の承認なしで本番まで自動配布する方式である。",
      "explanation": "これは誤りです。人の承認なしの本番自動配布は継続的デプロイです。"
    },
    {
      "id": "C",
      "text": "継続的デプロイは、定めた品質ゲートを通過した変更を本番まで自動配布する方式である。",
      "explanation": "これはdeploymentの正しい説明です。"
    },
    {
      "id": "D",
      "text": "手動承認はテストの代替ではなく、影響や監視を確認する判断点にできる。",
      "explanation": "これは本文の承認の役割と一致する正しい説明です。"
    },
    {
      "id": "E",
      "text": "手動承認を置けば、ビルドとテストは実行しなくてよい。",
      "explanation": "これは誤りです。承認は自動検査の代替ではありません。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "リリース担当者が注文APIを検証環境から本番へ配布する方式を選びます。継続的デリバリーと継続的デプロイについて、誤っている説明を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline approvals",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "deliveryとdeployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
