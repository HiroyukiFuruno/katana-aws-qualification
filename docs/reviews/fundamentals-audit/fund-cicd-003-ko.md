## fund-cicd-003
- locale: ko
- revision: 4
- correct: B,D
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 71ce891b2d20d1098a0cb3798b643d09606f8a2681f42a1aaa009ac2df28067b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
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
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "CI가 성공했으므로 모니터링 계획이나 다음 품질 게이트를 확인하지 않고 프로덕션에 배포한다.",
      "explanation": "CI 성공만으로는 프로덕션의 안전성이 보장되지 않으므로 다음 배포 조건을 평가해야 합니다."
    },
    {
      "id": "B",
      "text": "정해진 검사를 통과한 후보로서 다음 품질 게이트와 배포 조건을 평가한다.",
      "explanation": "CI 결과는 후속 판단에 사용하는 테스트 증거입니다."
    },
    {
      "id": "C",
      "text": "테스트 결과를 버리고 프로덕션용으로 동일한 소스에서 수동으로 다시 빌드한다.",
      "explanation": "이렇게 하면 테스트 결과와의 대응 관계가 사라지고 배포할 아티팩트가 변경될 수 있습니다."
    },
    {
      "id": "D",
      "text": "실패한 검사를 후속 단계로 진행하지 말고 로그와 변경 사항을 확인한 후 수정하여 검사를 다시 실행한다.",
      "explanation": "이렇게 하면 실패를 조기에 중단하고 동일한 검사로 수정 사항을 확인할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "릴리스 책임자는 주문 API의 CI 결과를 사용하여 다음 환경에 배포할지 결정합니다. 적절한 조치를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 개념",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CI 결과 활용",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
