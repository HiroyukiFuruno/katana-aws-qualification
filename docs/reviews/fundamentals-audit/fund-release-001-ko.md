## fund-release-001
- locale: ko
- revision: 2
- correct: A
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 313930ccba4647c0c476ecc608701a8aaa08551c2f090419cbab180e3897f258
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
      "text": "카나리 배포로서 나머지 요청은 현재 실행 중인 버전으로 처리한다",
      "explanation": "초기 릴리스 범위를 제한한 상태에서 업데이트된 버전의 결과를 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "업데이트된 버전을 릴리스하기 전에 현재 실행 중인 버전의 모든 인스턴스를 중지한다",
      "explanation": "현재 실행 중인 버전을 중지하면 나머지 요청을 처리할 수 없습니다."
    },
    {
      "id": "C",
      "text": "롤링 업데이트에서는 항상 모든 태스크를 동시에 교체한다",
      "explanation": "롤링 업데이트에서는 태스크를 순서대로 교체합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "결제 API를 업데이트하는 담당자는 먼저 프로덕션 요청의 일부를 업데이트된 버전으로 보내고 결과를 검증합니다. 이 방식에 대한 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS 배포 컨트롤러 및 전략",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "소량부터 릴리스하는 방식",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
