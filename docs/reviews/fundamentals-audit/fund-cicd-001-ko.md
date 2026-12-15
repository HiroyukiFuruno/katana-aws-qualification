## fund-cicd-001
- locale: ko
- revision: 4
- correct: A
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: d2c6148c7fc04276e1137d37f5af860f870ec99c4be0fe976fe9dd4b19840a03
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "커밋을 통합하고 빌드와 테스트를 자동으로 실행하여 변경 사항을 빠르게 검사합니다.",
      "explanation": "CI는 커밋을 시작점으로 빌드와 테스트를 수행하여 초기 단계에서 실패를 감지합니다."
    },
    {
      "id": "B",
      "text": "CI가 성공하면 프로덕션의 안전성이 무조건 보장됩니다.",
      "explanation": "CI 성공은 정해진 검사가 성공했다는 뜻일 뿐, 모든 프로덕션 위험을 보장하지는 않습니다."
    },
    {
      "id": "C",
      "text": "빌드 성공 여부만 확인하고 테스트는 프로덕션에 배포한 후 실행합니다.",
      "explanation": "CI에서는 빌드와 테스트를 수행하여 실패가 후속 단계로 전달되지 않도록 해야 합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "개발 팀은 주문 API의 커밋을 받은 직후 변경 사항을 빠르게 검사하려고 합니다. 지속적 통합(CI)에 대한 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 개념",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CI의 역할",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
