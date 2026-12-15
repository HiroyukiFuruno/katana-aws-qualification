## fund-cicd-007
- locale: ja
- revision: 4
- correct: C
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: cd0eb69dc609aeb27b0fa453333b23088d9e385440c1a9cab6d56d7e5d44112a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifact形式を変えてもstage間で同一成果物を追跡可能にする。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "成果物は、ビルドで生成するパッケージやコンテナイメージなどの配布単位である。",
      "explanation": "本文で説明した成果物の正しい定義です。"
    },
    {
      "id": "B",
      "text": "ダイジェストや版で成果物を識別すると、配布した実体を追跡できる。",
      "explanation": "版またはダイジェストは成果物を特定するための正しい識別子です。"
    },
    {
      "id": "C",
      "text": "環境ごとに再ビルドしても、生成元コミットが同じなら検査対象と配布対象は必ず同一である。",
      "explanation": "これは誤りです。再ビルドでは検査済みの成果物と本番の成果物が異なる可能性があります。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "リリース担当者は、検証環境で確認したコンテナイメージを本番へ配布します。成果物について、誤っている説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "成果物を追跡する方法",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
