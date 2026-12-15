## fund-release-006
- locale: ko
- revision: 2
- correct: B,E
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: d083b702ecd5df3fab204836d7c37de761f4274b431efc0d629a35be278354c8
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
      "text": "업데이트 버전과 이전 버전의 배송 등록 성공률을 나누어 확인한다",
      "explanation": "사용자에게 영향을 주는 처리 실패를 발견할 수 있습니다."
    },
    {
      "id": "B",
      "text": "전체 평균이 안정적이므로 이상이 없다고 판단한다",
      "explanation": "일부에 한정된 실패는 전체 평균으로 파악할 수 없습니다."
    },
    {
      "id": "C",
      "text": "실패가 중단 조건을 충족하면 업데이트 버전으로의 전환을 중단한다",
      "explanation": "영향 범위를 확대하지 않고 원인을 조사할 수 있습니다."
    },
    {
      "id": "D",
      "text": "담당자가 복구 절차와 이상이 시작된 시간을 확인한다",
      "explanation": "복구 판단과 사후 조사에 도움이 됩니다."
    },
    {
      "id": "E",
      "text": "실패한 처리는 제외하고 성공률이 회복될 때까지 릴리스를 계속한다",
      "explanation": "실패를 집계에서 제외하면 사용자에게 미치는 영향이 보이지 않게 됩니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "Delivery API의 업데이트 버전이 프로덕션 트래픽의 일부를 처리하고 있습니다. API 전체의 평균 응답 시간은 안정적이지만 업데이트 버전에서만 배송 등록 실패가 증가했습니다. 이 상황에서 잘못된 판단을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 경보 및 롤백 구성",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "전체 평균에 가려진 실패",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
