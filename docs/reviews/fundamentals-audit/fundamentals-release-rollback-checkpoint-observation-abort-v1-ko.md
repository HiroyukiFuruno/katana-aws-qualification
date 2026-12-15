## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: ko
- revision: 4
- correct: D
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 36f279a7b11c75da4559dc3c538f3f0ffbe2082a3b5580d0c1e3d4ba66fceebb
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "주문 API 카나리 배포 전에 운영 담당자는 새 버전의 주문 완료율이 하한을 밑돌면 배포를 중단하고 이전 버전으로 되돌리기로 결정했습니다. 프로덕션 요청의 5%를 처리하는 새 버전에서 판단에 필요한 건수를 관측한 결과 주문 완료율이 하한을 밑돌았습니다. 담당자가 가장 먼저 해야 할 일은 무엇입니까? 하나를 고르세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "새 버전으로 보내는 요청을 전체로 확대한다.",
      "explanation": "중단 조건을 충족한 상태에서 같은 문제를 겪는 사용자를 늘리게 됩니다."
    },
    {
      "id": "B",
      "text": "주문 완료율 모니터링을 중단하고 배포를 계속한다.",
      "explanation": "모니터링을 제거해도 완료율 저하는 해결되지 않습니다."
    },
    {
      "id": "C",
      "text": "이전 버전을 중지하고 새 버전으로 모든 트래픽을 보낸다.",
      "explanation": "이전 버전으로 되돌릴 때 사용할 처리 대상을 잃게 됩니다."
    },
    {
      "id": "D",
      "text": "배포 범위 확대를 중단하고 미리 정한 절차에 따라 요청을 이전 버전으로 되돌린다.",
      "explanation": "사전에 정한 조건을 충족했으므로 영향 확산을 막을 수 있습니다."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS CodeDeploy에서 경보 및 롤백 구성",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "릴리스 범위 확대 조건과 중지 조건 결정",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "중지 조건을 충족했으므로 영향 범위를 확대하지 않고 복구를 시작할 수 있습니다.",
    "concept": "릴리스 전에 모니터링 항목, 관찰 시간 및 중지 조건을 결정합니다."
  }
}
```
