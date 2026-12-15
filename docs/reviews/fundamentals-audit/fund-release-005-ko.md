## fund-release-005
- locale: ko
- revision: 3
- correct: B,C
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 3bccfb27268496cd37653a2d06844905fec742ef134cc57c73a9016909344159
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "배포 범위를 확대하지 않고 로그와 측정 경로를 확인한 뒤 새 버전의 주문 완료율을 다시 측정한다.",
      "explanation": "측정이 복구되면 단계적 확대 조건을 충족하는지 판단할 수 있습니다."
    },
    {
      "id": "B",
      "text": "새 버전의 주문 완료율이 기록되지 않았으므로 하한을 밑돌지 않았다고 판단한다.",
      "explanation": "측정값이 없으면 하한과 비교할 수 없습니다."
    },
    {
      "id": "C",
      "text": "전체 주문 완료율이 하한 이상이면 새 버전도 하한 이상이라고 간주하고 나머지 트래픽을 전환한다.",
      "explanation": "새 버전은 전체 요청의 5%만 처리하므로 이전 버전의 성공 건수에 새 버전의 실패가 묻힐 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "주문 API를 업데이트하는 운영 담당자가 프로덕션 요청의 5%를 새 버전으로 보냈습니다. 로그에서는 새 버전이 요청을 처리하는 것을 확인했지만, 새 버전의 주문 완료율은 측정할 수 없습니다. 배포 범위를 확대하려면 새 버전의 주문 완료율이 사전에 정한 하한 이상이어야 합니다. 이때 잘못된 판단을 두 가지 고르세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 경보 및 롤백 구성",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "모니터링 데이터가 부족할 때",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
