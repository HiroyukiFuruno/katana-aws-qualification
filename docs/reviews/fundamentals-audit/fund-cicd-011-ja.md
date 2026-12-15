## fund-cicd-011
- locale: ja
- revision: 4
- correct: A
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 38bdef451e312f73c6dd814cfb94c8766502d63c5cadf502ed2d5b1599f62dad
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
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "予定時刻を優先して本番へ配布し、後から原因を調査する。",
      "explanation": "これは誤りです。品質ゲートの未達時は影響を広げず、次の環境への配布を止めます。"
    },
    {
      "id": "B",
      "text": "次の環境への配布を止め、正常版を維持して失敗の原因を調査する。",
      "explanation": "未達時には後段へ進めず、正常版と検査証跡を保ちます。"
    },
    {
      "id": "C",
      "text": "定めた条件を保ったまま、修正後に同じ検査を再実行する。",
      "explanation": "原因を修正してから同じ品質ゲートの条件で確認するのが正しい対応です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "検証環境で必須テストが失敗し、エラー率も品質ゲートの基準を超えました。リリース責任者の対応として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "検証環境で合格基準を満たさない場合",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
