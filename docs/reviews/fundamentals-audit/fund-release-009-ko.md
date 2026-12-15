## fund-release-009
- locale: ko
- revision: 2
- correct: A,D
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: d2e16e1f7f783bb3af2ff6901cab19c3d3fdbb8cbe2ade997cfb95685c9347c6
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
      "text": "실제 주문 생성과 조회가 성공하는지 확인한다",
      "explanation": "업무에 필요한 작업이 복구되었는지 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "전환 작업이 완료된 것만으로 복구되었다고 판단한다",
      "explanation": "처리가 실제로 복구되었는지는 별도로 확인해야 합니다."
    },
    {
      "id": "C",
      "text": "장애 중 발생한 주문을 모두 삭제한다",
      "explanation": "처리되지 않은 주문인지 중복 주문인지 확인하지 않고 삭제하면 정상적인 주문을 잃을 수 있습니다."
    },
    {
      "id": "D",
      "text": "장애 중 저장된 주문과 다시 처리해야 할 주문을 구분한다",
      "explanation": "배포 롤백이 데이터에 미치는 범위를 확인할 수 있습니다."
    },
    {
      "id": "E",
      "text": "이전 버전으로 되돌렸으므로 모니터링 지표를 확인하지 않는다",
      "explanation": "이전 버전이라도 현재 환경에서 문제없이 작동한다고 보장할 수는 없습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "요금 계산에 이상이 발생한 주문 API를 이전 버전으로 롤백했습니다. 운영 담당자가 사용자에게 미치는 영향이 해소되었는지 확인하기 위해 수행할 절차를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 롤백 및 재배포",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "롤백 후 서비스 확인",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
