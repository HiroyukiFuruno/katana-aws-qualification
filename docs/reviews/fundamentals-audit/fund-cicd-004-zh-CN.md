## fund-cicd-004
- locale: zh-CN
- revision: 4
- correct: B,E
- asset SHA: 839d34e8d3a2aa6a446b649a25252b43cd63ad3eac9c0a1dbb8f3b32f1cd661c
- question SHA: 4984461c87fac5b42073d301e24a927e6b55a8073c70e2f0be5fb61e88f316ea
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "持续交付会使经过测试的变更保持在随时可以发布的状态。",
      "explanation": "这是对 delivery 的正确说明。"
    },
    {
      "id": "B",
      "text": "持续交付是一种始终无需人工批准即可自动部署到生产环境的方式。",
      "explanation": "这是错误的。无需人工批准即可自动部署到生产环境属于持续部署。"
    },
    {
      "id": "C",
      "text": "持续部署是一种将通过既定质量门禁的变更自动部署到生产环境的方式。",
      "explanation": "这是对 deployment 的正确说明。"
    },
    {
      "id": "D",
      "text": "手动批准不是测试的替代方式，而是可以用于确认影响和监控的决策点。",
      "explanation": "这与题干中对批准作用的说明一致，是正确的说明。"
    },
    {
      "id": "E",
      "text": "只要设置了手动批准，就无需执行构建和测试。",
      "explanation": "这是错误的。批准不能替代自动检查。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "发布负责人选择如何将订单 API 从验证环境部署到生产环境。关于持续交付和持续部署，请选择两项错误的说明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 审批",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery 与 deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
