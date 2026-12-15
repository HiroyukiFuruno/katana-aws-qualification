## fund-cicd-009
- locale: zh-CN
- revision: 4
- correct: B,E
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: cac632de86c06b0c5d904ba5eb433fbd987b3b93a2138397fe8daa57409f465d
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "将每个环境的 URL 嵌入构件，并重新构建生产环境构件。",
      "explanation": "重新构建会导致构件与已测试的构件产生差异。"
    },
    {
      "id": "B",
      "text": "将目标 URL 作为外部配置提供，并将已在验证环境中测试的摘要部署到下一个环境。",
      "explanation": "这种方式无需重新构建构件即可处理环境差异，并能保持测试对象与部署对象一致。"
    },
    {
      "id": "C",
      "text": "由负责人每次手动修改生产环境的目标地址，并且不留下记录。",
      "explanation": "这会失去可复现性和可审计性。"
    },
    {
      "id": "D",
      "text": "只要使用“latest”标签，就不必确定经过测试的构件。",
      "explanation": "仅使用“latest”标签无法固定实际部署的构件。"
    },
    {
      "id": "E",
      "text": "关联并保存源提交、构件摘要和测试结果。",
      "explanation": "这是正确的处理方式，因为它可以追踪变更、实际构件和测试。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "对于在验证环境和生产环境中目标 URL 不同的 Web 服务，在不改变同一构件的情况下将其部署到下一个环境。请选择两项正确的处理方式。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 构件",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "环境差异与晋级",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
