## fund-cicd-008
- locale: ja
- revision: 4
- correct: A,D
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: b3d1a09d2d20f95d1dc03cd2f759fb4f2fc21f707b8d74ce82be6da7c8b46469
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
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
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "リリース担当者の記憶だけを、成果物と検査の対応証跡にする。",
      "explanation": "これは誤りです。再現可能な証跡ではありません。"
    },
    {
      "id": "B",
      "text": "生成元コミット、成果物の版またはダイジェスト、検査結果を保存する。",
      "explanation": "変更、配布実体、検査結果を対応付ける正しい対応です。"
    },
    {
      "id": "C",
      "text": "検証環境で検査したダイジェストを、本番への配布でも使う。",
      "explanation": "検査対象と配布対象を同一に保つ正しい対応です。"
    },
    {
      "id": "D",
      "text": "本番用に再ビルドした成果物を、検査済みと同じものとして記録する。",
      "explanation": "これは誤りです。再ビルドした実体は検査済みの成果物と異なる可能性があります。"
    },
    {
      "id": "E",
      "text": "環境固有の接続先は外部設定として与え、成果物自体は変更しない。",
      "explanation": "同一の成果物を維持しながら環境差を扱う正しい対応です。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "監査担当者が本番へ配布した成果物と検査の対応を確認します。誤っている対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "本番成果物の追跡",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
