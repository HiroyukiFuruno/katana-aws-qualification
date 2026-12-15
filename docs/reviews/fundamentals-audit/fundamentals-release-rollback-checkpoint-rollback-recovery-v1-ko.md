## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 8f4ab8df980510be5019f269511b6e5db387ebae1e60450c4f65ff4c017ac50e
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "주문 API의 업데이트된 버전에 결함이 있습니다. 데이터 형식이나 종속 대상은 변경되지 않았고 이전 버전이 실행 중입니다. 사용자 처리를 가장 빠르게 복구할 수 있는 조치를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "이전 버전으로 롤백하는 절차를 실행하고 실제 주문 처리를 확인",
      "explanation": "호환성이 확인되었으므로 이전 버전으로 전환할 수 있습니다."
    },
    {
      "id": "B",
      "text": "조사가 끝날 때까지 업데이트된 버전으로의 전환 계속",
      "explanation": "장애의 영향 범위를 확대하므로 부적절합니다."
    },
    {
      "id": "C",
      "text": "만일을 위해 모든 주문을 다시 기록",
      "explanation": "데이터를 다시 기록해야 한다는 근거가 없습니다."
    },
    {
      "id": "D",
      "text": "모니터링 알림만 중지",
      "explanation": "알림을 중지해도 사용자 처리는 복구되지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS CodeDeploy의 롤백 및 재배포",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "이전 버전으로의 롤백과 수정 버전 적용 선택",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "호환성이 확인되었으므로 이전 버전으로 전환할 수 있습니다.",
    "concept": "이전 버전을 적용하기 전에 데이터 및 종속 대상과의 호환성을 확인합니다."
  }
}
```
