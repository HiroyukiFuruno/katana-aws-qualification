## fund-iam-112
- locale: zh-CN
- revision: 4
- correct: C,D
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 105e9bfd23366dbef83e1b09145c9b240e7f90e83dafcb1ef67ac79c5eefff7c
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "列出处理所执行的操作和目标资源。",
      "explanation": "这为所需权限提供依据。"
    },
    {
      "id": "B",
      "text": "按执行主体分开角色。",
      "explanation": "这会分离主体并支持追踪。"
    },
    {
      "id": "C",
      "text": "为了避免故障排查，允许所有操作。",
      "explanation": "过度授权会扩大影响范围。"
    },
    {
      "id": "D",
      "text": "在共享配置中放置一个没有期限的长期密钥。",
      "explanation": "这会带来泄露影响和撤销管理方面的问题。"
    },
    {
      "id": "E",
      "text": "验证实际访问，包括 Deny 和条件。",
      "explanation": "这可以确认有效权限。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "负责添加购买处理的开发人员分别运行两个处理：一个保存订单信息，另一个用于审计并查看订单内容。在为两者设计权限时，请选择两个错误的策略。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM 最佳实践",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "最小权限与短期凭证",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
