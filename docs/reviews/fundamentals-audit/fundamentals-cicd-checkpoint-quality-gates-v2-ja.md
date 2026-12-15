## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: ja
- revision: 2
- correct: A
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: e908188bfa5d02bffc18e6d9debd11a92e21016f2f4243a5cc74ae57a4496c0a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "次の段階に進む条件を決めておく",
  "prompt": "リリース担当者が、検証環境の必須テストが合格基準を満たしていないことを確認しました。次に取る対応を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "次の環境への配布を止め、正常版を維持して原因を調査する",
      "explanation": "品質ゲートは未達の成果物を後段へ進めない停止条件です。"
    },
    {
      "id": "B",
      "text": "予定時刻なので本番への配布を続ける",
      "explanation": "条件未達を無視しています。"
    },
    {
      "id": "C",
      "text": "証跡を残さず基準を下げる",
      "explanation": "再現可能な運用ではありません。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "品質ゲート未達なら止めて調査します。",
    "concept": "品質ゲート"
  }
}
```
