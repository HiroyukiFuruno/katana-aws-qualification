## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: ja
- revision: 2
- correct: B
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 62a737bcef827f3baab41b6ea6471a04cb071bc218be3a82c8c3401a25568590
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "継続的デリバリーと継続的デプロイを区別する",
  "prompt": "運用チームは、検査済みの変更をいつでもリリースできる状態に保ち、担当者が承認した場合にだけ本番へ反映します。この方針に合うものを1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "継続的デプロイ",
      "explanation": "人の承認なしで本番まで自動配布する方式です。"
    },
    {
      "id": "B",
      "text": "継続的デリバリー",
      "explanation": "いつでもリリースできる状態を保ちます。"
    },
    {
      "id": "C",
      "text": "手動での再ビルド",
      "explanation": "配布可能状態の定義ではありません。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline approvals",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "deliveryはリリース可能状態です。",
    "concept": "継続的デリバリー"
  }
}
```
