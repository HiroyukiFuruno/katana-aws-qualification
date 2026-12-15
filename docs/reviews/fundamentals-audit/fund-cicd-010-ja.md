## fund-cicd-010
- locale: ja
- revision: 4
- correct: B
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: e2f52c54b52588668f13f022d858a95e4eb6fec6067372fb4d4e7ed5e7eeb0b2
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "検査を実行した事実だけで、結果に関わらず後段へ進める停止点である。",
      "explanation": "品質ゲートは実行の有無ではなく、定めた条件を満たす結果で判断します。"
    },
    {
      "id": "B",
      "text": "定めた検査と合格基準を満たさない成果物を、次の環境へ配布しない停止点である。",
      "explanation": "これは品質ゲートの正しい役割です。"
    },
    {
      "id": "C",
      "text": "予定時刻を守るため、未達時には閾値をその場で下げる仕組みである。",
      "explanation": "未達時に根拠なく条件を下げると、品質ゲートの意味を失います。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "リリース担当者は、検証環境の結果を基に本番へ配布するかを判断します。品質ゲートについて、正しい説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "品質ゲートの停止条件",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
