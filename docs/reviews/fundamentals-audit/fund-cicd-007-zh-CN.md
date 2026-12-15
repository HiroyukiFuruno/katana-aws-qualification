## fund-cicd-007
- locale: zh-CN
- revision: 4
- correct: C
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 72b01f423a8af1c8de6fa76cd4a59ed71298b66f0617e61fac73ce09f52b7f60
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "构件是构建生成的可部署单元，例如软件包或容器镜像。",
      "explanation": "这是本文所述构件的正确定义。"
    },
    {
      "id": "B",
      "text": "使用摘要或版本标识构件，就可以追踪已部署的构件实体。",
      "explanation": "版本或摘要是用于确定构件的正确标识符。"
    },
    {
      "id": "C",
      "text": "即使针对每个环境重新构建，只要源提交相同，测试对象和部署对象就一定相同。",
      "explanation": "这是错误的。重新构建可能导致已测试的构件与部署到生产环境的构件不同。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "发布负责人将验证环境中确认过的容器镜像部署到生产环境。请选出一项关于构件的错误说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 构件",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "追踪构件的方法",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
