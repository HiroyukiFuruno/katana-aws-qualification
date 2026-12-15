## fund-cicd-004
- locale: ko
- revision: 4
- correct: B,E
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: cf6f335f4b9d73ceac6048fec599f303d34cf82c0fc12ca2ec91b31ac4dfe98a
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "지속적 딜리버리는 테스트를 통과한 변경 사항을 언제든 릴리스할 수 있는 상태로 유지한다.",
      "explanation": "이는 delivery에 대한 올바른 설명입니다."
    },
    {
      "id": "B",
      "text": "지속적 딜리버리는 반드시 사람의 승인 없이 프로덕션까지 자동으로 배포하는 방식이다.",
      "explanation": "이는 잘못된 설명입니다. 사람의 승인 없이 프로덕션으로 자동 배포하는 것은 지속적 배포입니다."
    },
    {
      "id": "C",
      "text": "지속적 배포는 정해진 품질 게이트를 통과한 변경 사항을 프로덕션까지 자동으로 배포하는 방식이다.",
      "explanation": "이는 deployment에 대한 올바른 설명입니다."
    },
    {
      "id": "D",
      "text": "수동 승인은 테스트의 대체 수단이 아니라 영향과 모니터링을 확인하는 판단 지점으로 사용할 수 있다.",
      "explanation": "이는 본문에서 설명한 승인의 역할과 일치하는 올바른 설명입니다."
    },
    {
      "id": "E",
      "text": "수동 승인을 설정하면 빌드와 테스트를 실행하지 않아도 된다.",
      "explanation": "이는 잘못된 설명입니다. 승인은 자동 검사를 대신할 수 없습니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "릴리스 담당자는 주문 API를 검증 환경에서 프로덕션으로 배포하는 방식을 선택합니다. 지속적 딜리버리와 지속적 배포에 대해 잘못된 설명을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 승인",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery와 deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
