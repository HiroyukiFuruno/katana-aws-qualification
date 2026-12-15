## fund-cicd-012
- locale: zh-CN
- revision: 5
- correct: B,D
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 31c4208b06e28d0e54b97687d6ed40a59b697dd8752bfb927f719933769f0fc0
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "将经过测试的同一构件分发到生产环境的一部分，并且仅在满足预先确定的标准时扩大发布范围。",
      "explanation": "使用同一构件可以保持与验证结果的一致性。限制发布范围可以降低异常扩大的可能性。"
    },
    {
      "id": "B",
      "text": "为了按计划发布，在超过标准后提高可接受错误率的上限。",
      "explanation": "在观察到生产部署结果后放宽停止条件，可能使用户暴露于超过团队约定容忍程度的错误。"
    },
    {
      "id": "C",
      "text": "预先记录通过条件、发生失败时的负责人、日志保存位置以及重新运行步骤。",
      "explanation": "即使负责人发生变化，也可以按照相同的步骤判断是否停止和重新运行。"
    },
    {
      "id": "D",
      "text": "删除测试失败日志以及正常运行的发布版本构件后，再次进行分发。",
      "explanation": "这会丢失调查原因所需的记录，以及可用于回滚的构件。"
    },
    {
      "id": "E",
      "text": "如果未达到标准，则停止扩大发布范围；修复原因后，在相同条件下重新测试。",
      "explanation": "可以使用相同的标准确认结果，并判断是否再次推进。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "运维人员将新的构建构件部署到生产环境的一部分，并在继续使用经过测试的同一构件的同时逐步扩大发布范围，以限制影响。请选择其中两项错误的部署方式。",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 部署配置",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "渐进式晋级的运用",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
