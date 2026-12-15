## fund-release-003
- locale: ko
- revision: 2
- correct: A,D
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: b6257c9c5e169fce39a10be4d8745ccb27d0efb17beeddb83f5aacdda533d46b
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
      "text": "처음에 업데이트된 버전으로 보낼 요청의 비율을 결정한다",
      "explanation": "이는 영향을 제한할 수 있는 방식을 선택하기 위한 조건입니다."
    },
    {
      "id": "B",
      "text": "이전 버전과 업데이트된 버전이 동일한 데이터를 사용하는 경우에도 호환성을 조사하지 않는다",
      "explanation": "방식과 관계없이 공유 데이터의 호환성을 확인해야 합니다."
    },
    {
      "id": "C",
      "text": "모니터링이 없어도 운영자가 모든 사용자를 한 번에 전환한다",
      "explanation": "이상 징후를 감지하고 영향을 제한하기가 더 어려워집니다."
    },
    {
      "id": "D",
      "text": "환경을 병렬로 실행할 수 있는 용량과 롤백 절차를 확인한다",
      "explanation": "이를 통해 환경을 전환하는 방식의 실현 가능성을 판단할 수 있습니다."
    },
    {
      "id": "E",
      "text": "방식을 결정하면 모든 장애에서 자동으로 복구할 수 있다고 간주한다",
      "explanation": "데이터 또는 외부 종속성의 문제는 별도로 확인해야 합니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "예약 API 운영 팀은 일시적인 추가 용량을 사용할 수 있지만, 새 기능에 이상이 발생할 경우 사용자에게 미치는 영향을 제한하려고 합니다. 방식을 선택할 때 수행해야 할 작업을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS 배포 컨트롤러 및 전략",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "요구 사항에 따라 릴리스 방식 선택하기",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
