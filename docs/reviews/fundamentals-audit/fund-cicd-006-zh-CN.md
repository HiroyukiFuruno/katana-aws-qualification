## fund-cicd-006
- locale: zh-CN
- revision: 4
- correct: A,D
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 2be497389bf5237ae22e7baec10c9a27607cd7c9f7467fe180e09a56c5492b33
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "这种方式属于持续部署，会自动部署通过既定质量门禁的变更。",
      "explanation": "无需人工批准即可自动部署到生产环境的方式是持续部署。"
    },
    {
      "id": "B",
      "text": "因为是持续交付，所以一定会在无需人工批准的情况下自动部署到生产环境。",
      "explanation": "交付表示版本处于可发布状态，并不一定意味着会自动部署到生产环境。"
    },
    {
      "id": "C",
      "text": "既然选择了自动部署，就不记录质量门禁失败并继续进入后续阶段。",
      "explanation": "即使采用自动部署，未通过质量门禁时也必须停止后续阶段。"
    },
    {
      "id": "D",
      "text": "通过标识符确认部署到生产环境的构件与在验证环境中测试的构件相同。",
      "explanation": "无论采用哪种部署方式，都可以追踪经过测试的实体和已部署的实体。"
    },
    {
      "id": "E",
      "text": "针对每个环境差异重新构建生产构件，然后自动部署。",
      "explanation": "重新构建会导致构件与已测试的实体产生差异。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "支付团队会在无需人工批准的情况下，将经过测试的构件自动部署到生产环境。请根据本文选择两项正确的做法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "选择部署方式",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
