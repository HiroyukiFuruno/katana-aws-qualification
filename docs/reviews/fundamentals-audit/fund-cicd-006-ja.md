## fund-cicd-006
- locale: ja
- revision: 4
- correct: A,D
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: dbff980e33cc789f43712c4464ef3b3f4f952769be527003271b7b4d6ceb1978
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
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
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "方式は継続的デプロイであり、定めた品質ゲートを通過した変更を自動配布する。",
      "explanation": "人の承認なしに本番まで自動配布する方式は継続的デプロイです。"
    },
    {
      "id": "B",
      "text": "継続的デリバリーなので、必ず人の承認なしで本番まで自動配布される。",
      "explanation": "deliveryはリリース可能な状態であり、自動本番配布を必ず意味しません。"
    },
    {
      "id": "C",
      "text": "自動配布を選んだので、品質ゲートの失敗は記録せず後段へ進める。",
      "explanation": "自動配布でも品質ゲートの未達では後段を止める必要があります。"
    },
    {
      "id": "D",
      "text": "本番に配布する成果物が、検証環境で検査した成果物と同じであることを識別子で確かめる。",
      "explanation": "配布方式にかかわらず、検査した実体と配布した実体を追跡できます。"
    },
    {
      "id": "E",
      "text": "環境差ごとに本番用の成果物を作り直してから自動配布する。",
      "explanation": "再ビルドすると、検査済みの実体との差異を作ります。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "決済チームは検査済みの成果物を、人の承認なしで本番まで自動配布します。本文に沿った正しい対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "配布方式の選択",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
