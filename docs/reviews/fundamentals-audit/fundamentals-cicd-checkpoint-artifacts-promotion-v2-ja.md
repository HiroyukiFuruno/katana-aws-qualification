## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: ja
- revision: 2
- correct: C
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 2143cb56915d6b09d415bdac955d199b0572ae0cd03c0275b0d043fd12064ddd
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "検証した成果物をそのまま本番へ届ける",
  "prompt": "リリース担当者は、検証環境でテストを通過した注文APIの配布用成果物を本番へ展開します。検証済みの成果物を本番で使う方法を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "本番で再ビルドする",
      "explanation": "検査対象の成果物との差が生じ得ます。"
    },
    {
      "id": "B",
      "text": "「latest」タグだけを参照する",
      "explanation": "実体を固定できません。"
    },
    {
      "id": "C",
      "text": "同じダイジェストまたは版の成果物を次の環境へ配布する",
      "explanation": "検査対象と配布対象の成果物を同じにできます。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "同一成果物を環境間で昇格します。",
    "concept": "昇格"
  }
}
```
