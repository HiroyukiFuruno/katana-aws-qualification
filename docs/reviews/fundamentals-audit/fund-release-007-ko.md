## fund-release-007
- locale: ko
- revision: 2
- correct: A
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: f13249b6b2aad8b7e739b441a3b57199833dd87078855ef5c8c87ca760d2866d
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
      "text": "장애가 발생하기 전의 애플리케이션을 다시 배포한다",
      "explanation": "이 작업은 이전 실행 구성으로 되돌립니다."
    },
    {
      "id": "B",
      "text": "현재 버전을 유지한 채 수정 사항을 추가하여 배포한다",
      "explanation": "이는 수정 버전을 배포하는 방법이며, 이전 버전으로 되돌리는 작업이 아닙니다."
    },
    {
      "id": "C",
      "text": "오류 로그를 삭제한다",
      "explanation": "애플리케이션 버전은 변경되지 않으며 장애도 해결되지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "재고 API의 업데이트 버전에서 장애가 발생했습니다. 이전 버전으로 현재 데이터를 읽을 수 있음이 확인되었습니다. 롤백에 해당하는 작업을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 롤백 및 재배포",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "롤백의 의미",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
