## fund-cicd-009
- locale: ja
- revision: 4
- correct: B,E
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 9d0647638e10ed7c0832fd0f5182f0efdb619520a78f3ae617f82831dba533ab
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
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "環境ごとにURLを埋め込み、本番用の成果物を再ビルドする。",
      "explanation": "再ビルドすると検査済みの成果物との差異が生じます。"
    },
    {
      "id": "B",
      "text": "接続先URLは外部設定として与え、検証環境で検査したダイジェストを次の環境へ配布する。",
      "explanation": "成果物を作り直さず環境差を扱い、検査対象と配布対象を同一に保てます。"
    },
    {
      "id": "C",
      "text": "本番の接続先を担当者が都度手作業で書き換え、記録を残さない。",
      "explanation": "再現性と監査性を失います。"
    },
    {
      "id": "D",
      "text": "「latest」タグを使えば、検査した成果物を特定しなくてもよい。",
      "explanation": "「latest」タグだけでは配布実体を固定できません。"
    },
    {
      "id": "E",
      "text": "生成元コミット、成果物のダイジェスト、検査結果を関連付けて保存する。",
      "explanation": "変更、実体、検査を追跡できる正しい対応です。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "検証環境と本番で接続先URLが異なるWebサービスを、同一の成果物のまま次の環境へ配布します。正しい対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline artifacts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "環境差と昇格",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
