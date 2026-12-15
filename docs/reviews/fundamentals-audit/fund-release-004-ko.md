## fund-release-004
- locale: ko
- revision: 3
- correct: A,C
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: c993d100220f1fb8dc9f9f586dafed57f0ab09cd84b617b2930a85ef468dd869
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
      "text": "관찰 시간과 롤아웃 확대를 중단할 오류율 또는 응답 시간 기준",
      "explanation": "메트릭을 어떻게 판단할지 미리 합의할 수 있습니다."
    },
    {
      "id": "B",
      "text": "업데이트 버전에서 이상이 발생하더라도 반드시 예정된 시간에 전체 릴리스한다는 정책",
      "explanation": "릴리스 시간보다 정해 둔 안전 조건을 따라야 합니다."
    },
    {
      "id": "C",
      "text": "업데이트 버전과 이전 버전을 비교할 대상 작업과 메트릭",
      "explanation": "동일한 작업의 차이를 확인할 수 있으므로 전체 평균만 볼 때보다 업데이트 버전의 실패를 놓치기 어렵습니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "Search API 담당자가 업데이트 버전을 일부 프로덕션 요청에 릴리스합니다. 업데이트 버전으로 인한 이상을 조기에 발견하려면 릴리스 전에 결정해야 할 사항을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 경보 및 롤백 구성",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "릴리스 전에 결정할 중단 조건",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
