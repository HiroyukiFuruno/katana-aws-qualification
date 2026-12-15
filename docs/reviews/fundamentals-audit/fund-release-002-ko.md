## fund-release-002
- locale: ko
- revision: 2
- correct: C
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 38045a81b18690cd5cb264c4c620ded5595e24e8b3c660a464fad37c752733cf
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
      "text": "사용자를 전환하기 전에 새 환경을 검증할 수 있다",
      "explanation": "현재 환경을 실행한 상태로 새 환경을 준비할 수 있습니다."
    },
    {
      "id": "B",
      "text": "동시에 실행하는 두 환경의 용량을 확인한다",
      "explanation": "두 환경을 일시적으로 실행할 수 있는 충분한 용량이 필요합니다."
    },
    {
      "id": "C",
      "text": "사용자를 되돌리면 공유 데이터의 변경 사항도 자동으로 되돌아간다",
      "explanation": "트래픽을 되돌리는 작업은 데이터를 변경하지 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "예약 API 운영자는 현재 환경과 업데이트된 환경을 나란히 실행하고, 검증 후 사용자 트래픽을 업데이트된 환경으로 전환합니다. 블루/그린 배포에 대한 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon ECS 배포 컨트롤러 및 전략",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "두 환경 간 전환",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
