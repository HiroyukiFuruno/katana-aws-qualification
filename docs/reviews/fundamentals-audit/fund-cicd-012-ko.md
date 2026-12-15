## fund-cicd-012
- locale: ko
- revision: 5
- correct: B,D
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: c502a2388cd62fb8af735f271392e6a78401ce66b85ac9d3769ca4f2f0c5eb29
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "검증한 동일한 아티팩트를 프로덕션의 일부에 배포하고 사전에 정한 기준을 충족한 경우에만 릴리스 범위를 확대합니다.",
      "explanation": "동일한 아티팩트를 사용하면 검증 결과와의 일관성을 유지할 수 있습니다. 릴리스 범위를 제한하면 사고가 확산될 가능성이 줄어듭니다."
    },
    {
      "id": "B",
      "text": "예정대로 릴리스하기 위해 기준을 초과한 후 허용 가능한 오류율의 상한을 높입니다.",
      "explanation": "프로덕션 배포를 관찰한 후 중지 조건을 완화하면 팀이 허용하기로 한 수준보다 많은 오류에 사용자가 노출될 수 있습니다."
    },
    {
      "id": "C",
      "text": "통과 조건, 실패 시 담당자, 로그 저장 위치, 재실행 절차를 미리 기록합니다.",
      "explanation": "담당자가 바뀌어도 중지 및 재실행 여부를 동일한 절차로 판단할 수 있습니다."
    },
    {
      "id": "D",
      "text": "검사 실패 로그와 정상적으로 실행 중이던 릴리스의 아티팩트를 삭제한 후 다시 배포합니다.",
      "explanation": "이렇게 하면 원인을 조사하는 데 필요한 기록과 롤백에 사용할 수 있는 아티팩트를 잃게 됩니다."
    },
    {
      "id": "E",
      "text": "기준을 충족하지 못하면 릴리스 범위 확대를 중지하고 원인을 수정한 후 동일한 조건으로 다시 검사합니다.",
      "explanation": "동일한 기준으로 결과를 확인할 수 있으므로 다시 진행할지 판단할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "운영 담당자는 새로운 빌드 아티팩트를 프로덕션의 일부에 배포하고 검사된 동일한 아티팩트를 사용하면서 영향을 제한하기 위해 릴리스 범위를 확대합니다. 이 배포 방식에서 잘못된 접근 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 배포 구성",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "단계적 승격 운영",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
