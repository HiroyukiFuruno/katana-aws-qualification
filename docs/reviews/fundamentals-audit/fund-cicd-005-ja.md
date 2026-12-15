## fund-cicd-005
- locale: ja
- revision: 4
- correct: B
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 702afc3acb9b95e296c4b4353decd8450acb2e87d78713c1f790fb3c0f26588c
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "自動テストを不要にし、承認者の印象だけで進める。",
      "explanation": "手動承認は自動テストの代替ではありません。"
    },
    {
      "id": "B",
      "text": "変更影響、変更窓、監視計画を確認して進行を判断する。",
      "explanation": "承認を配布前の責任ある判断点として使えます。"
    },
    {
      "id": "C",
      "text": "承認後に本番専用の成果物を再ビルドする。",
      "explanation": "検査済みの成果物との差異が生まれるため、承認の目的ではありません。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "リリース責任者が検証環境で検査済みのWebアプリを本番へ配布します。手動承認の適切な使い方を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline approvals",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "本番前の承認",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
