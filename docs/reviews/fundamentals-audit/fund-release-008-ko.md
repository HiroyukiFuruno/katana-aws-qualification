## fund-release-008
- locale: ko
- revision: 3
- correct: C
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 6e7a69e525daf0b6f184ef1ea4b50610d82387f3cd1969d49716c782ecff6254
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
      "text": "새 버전이 저장한 예약을 식별하고 어떤 사용자의 조회가 영향을 받는지 확인한다.",
      "explanation": "이미 기록된 데이터에도 대응해야 하므로 영향 범위를 조사해야 합니다."
    },
    {
      "id": "B",
      "text": "새 형식을 읽을 수 있는 수정 버전을 준비하고 기존 예약과 새 버전이 저장한 예약을 모두 조회할 수 있는지 검증한다.",
      "explanation": "이전 데이터와 새 데이터를 유지한 채 복구할 수 있는 방안을 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "트래픽을 이전 버전으로 되돌리면 예약 데이터 형식도 자동으로 이전 형식으로 되돌아간다고 판단한다.",
      "explanation": "요청의 대상만 바꾸어도 이미 저장된 데이터가 변경되지는 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "예약 API 운영 담당자가 새 버전이 일부 예약을 이전 버전에서 읽을 수 없는 형식으로 저장한 것을 확인했습니다. 저장된 예약을 잃지 않고 예약 조회를 복구하려면 어떤 판단이 잘못되었습니까? 하나를 고르세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 롤백 및 재배포",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "롤백으로 데이터는 변경되지 않는다",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
