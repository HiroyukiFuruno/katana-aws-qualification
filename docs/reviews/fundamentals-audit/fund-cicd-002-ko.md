## fund-cicd-002
- locale: ko
- revision: 4
- correct: C
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 1c3e0dba5782fc32e26a49601d21fb8718d0aa55c4954fc5de72a42702dbbef4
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "각 소규모 커밋마다 동일한 빌드와 테스트를 실행합니다.",
      "explanation": "변경 사항과 검사 결과 사이의 간격이 짧을수록 원인을 추적하기 쉽습니다."
    },
    {
      "id": "B",
      "text": "실패하면 로그, 입력 및 변경 내용을 확인하고 수정한 후 동일한 검사를 다시 실행합니다.",
      "explanation": "이는 올바른 방식입니다. 실패를 후속 단계로 전달하지 않고 동일한 조건에서 확인합니다."
    },
    {
      "id": "C",
      "text": "실패 로그를 남기지 않고 몇 주간의 변경 사항을 모은 다음 수동으로 검사합니다.",
      "explanation": "이는 잘못된 방식입니다. 차이가 커지고 수정 근거도 사라지므로 원인을 좁힐 수 없습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "주문 API를 변경한 개발 팀은 통합 중 발생한 실패의 원인을 좁히려고 합니다. 잘못된 진행 방식을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 개념",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "통합 실패 원인 추적",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
