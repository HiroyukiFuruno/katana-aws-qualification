## fund-release-012
- locale: ko
- revision: 2
- correct: B,E
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 8ee6889dfcf843fb27959284eb132f3ee6419d2363c1610797b7ec09001f2832
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "이전 버전이 업데이트 버전에서 작성한 데이터를 읽을 수 있는지 확인합니다.",
      "explanation": "이는 애플리케이션을 이전 버전으로 되돌리는 데 필요한 확인입니다."
    },
    {
      "id": "B",
      "text": "이전 버전을 적용하면 스키마 변경도 자동으로 되돌아간다고 생각합니다.",
      "explanation": "애플리케이션을 배포해도 데이터베이스 구조는 되돌아가지 않습니다."
    },
    {
      "id": "C",
      "text": "복원 대상을 준비하고 복원된 데이터를 애플리케이션이 사용할 수 있는지 확인합니다.",
      "explanation": "데이터와 애플리케이션의 조합이 성립하는지 검증할 수 있습니다."
    },
    {
      "id": "D",
      "text": "백업에서 복원하는 경우 백업 후 생성된 새 예약을 어떻게 처리할지 결정합니다.",
      "explanation": "복원 시점 이후의 데이터가 손실될 수 있기 때문입니다."
    },
    {
      "id": "E",
      "text": "백업 생성에 성공했으므로 복원 절차 검증을 생략합니다.",
      "explanation": "백업이 존재한다는 사실만으로는 복원 절차와 소요 시간을 확인할 수 없습니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "예약 API의 업데이트 버전이 데이터 구조도 변경합니다. 운영 팀은 장애 발생 시 애플리케이션과 데이터를 어느 시점까지 되돌릴 수 있는지 계획하고 있습니다. 잘못된 생각을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 규범 지침: 데이터베이스 스키마 변경",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "애플리케이션 복구와 데이터 복구 구분",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
