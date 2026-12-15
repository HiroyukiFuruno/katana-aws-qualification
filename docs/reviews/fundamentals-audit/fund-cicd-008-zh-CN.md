## fund-cicd-008
- locale: zh-CN
- revision: 4
- correct: A,D
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: c1632c7864932feb48e81b057ffef5d9c33b7c08cb5e2f5adacb226cdfa52afb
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "只把发布负责人的记忆作为构件与测试之间对应关系的证据。",
      "explanation": "这是错误的，因为它不是可复现的证据。"
    },
    {
      "id": "B",
      "text": "保存源提交、构件版本或摘要以及测试结果。",
      "explanation": "这是将更改、已部署构件实体和测试结果关联起来的正确做法。"
    },
    {
      "id": "C",
      "text": "在部署到生产环境时也使用验证环境中测试过的摘要。",
      "explanation": "这是保持测试对象与部署对象相同的正确做法。"
    },
    {
      "id": "D",
      "text": "将为生产环境重新构建的构件记录为与已测试构件相同。",
      "explanation": "这是错误的。重新构建的构件可能与已测试的构件不同。"
    },
    {
      "id": "E",
      "text": "将环境特有的连接目标作为外部配置提供，不修改构件本身。",
      "explanation": "这是在保持同一构件的同时处理环境差异的正确做法。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "审计人员要确认部署到生产环境的构件与测试之间的对应关系。请选择两项错误做法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 构件",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "追踪生产构件",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
