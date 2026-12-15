## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: ko
- revision: 2
- correct: C
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 19ae13d2a99ec32de4442531faca5c5b6e8d41b7077a94f77e9dc5e17fd83811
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "주문 API 운영팀은 전체 트래픽을 전환하기 전에 프로덕션 요청의 5%만 사용하여 업데이트된 버전을 확인하려고 합니다. 이 요구 사항을 직접 충족하는 방식을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "작업 일괄 교체",
      "explanation": "한 번에 모두 교체하면 영향을 처음 5%로 제한할 수 없습니다."
    },
    {
      "id": "B",
      "text": "모든 요청 동시 전환",
      "explanation": "실제 트래픽의 일부로 검증할 시간이 없습니다."
    },
    {
      "id": "C",
      "text": "카나리 배포",
      "explanation": "처음에는 요청의 일부만 업데이트된 버전으로 보냅니다."
    },
    {
      "id": "D",
      "text": "데이터베이스 백업",
      "explanation": "백업은 복구에 대비하기 위한 것이며 트래픽을 라우팅하지 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Amazon ECS 배포 컨트롤러 및 전략",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "트래픽 범위와 전환 방식 선택",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "처음에는 요청의 일부만 업데이트된 버전으로 보냅니다.",
    "concept": "작업 교체와 사용자 트래픽이 전송되는 대상으로의 전환을 구분합니다."
  }
}
```
