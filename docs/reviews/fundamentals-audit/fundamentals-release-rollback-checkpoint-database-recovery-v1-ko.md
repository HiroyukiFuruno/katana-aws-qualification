## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: ko
- revision: 2
- correct: C,D
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 2697b2ae89f27c33f140e15e7f8ba393bc9eb3ec53865149980fb42c0e4dc961
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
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
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "이전 주문 API와 새 주문 API가 동시에 실행되는 상태에서 배송 목적지를 저장하는 열을 변경하려고 합니다. 안전한 마이그레이션과 복구를 위해 운영 담당자가 수행해야 할 작업을 두 가지 선택하십시오.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "이전 버전이 실행 중인 동안 기존 열을 삭제한다",
      "explanation": "이전 버전이 해당 열을 사용하고 있으면 처리가 실패합니다."
    },
    {
      "id": "B",
      "text": "데이터베이스 변경 사항을 기록하지 않는다",
      "explanation": "문제 발생 시 조사하고 복원 방법을 결정하려면 변경 이력이 필요합니다."
    },
    {
      "id": "C",
      "text": "새 열을 추가하고 이전 버전과 업데이트된 버전의 읽기 및 쓰기를 미리 테스트한다",
      "explanation": "이렇게 하면 이전 버전과 업데이트된 버전이 동일한 데이터베이스를 사용할 수 있는지 검증할 수 있습니다."
    },
    {
      "id": "D",
      "text": "백업에서 별도의 환경으로 복원하고 주문 데이터 확인을 시도한다",
      "explanation": "이렇게 하면 복원 후 필요한 데이터와 절차를 검증할 수 있습니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS 규범적 지침: 데이터베이스 스키마 변경",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "이전 애플리케이션과 새 애플리케이션이 모두 사용할 수 있는 데이터 구조 만들기",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "이렇게 하면 이전 버전과 업데이트된 버전이 동일한 데이터베이스를 사용할 수 있는지 검증할 수 있습니다. 이렇게 하면 복원 후 필요한 데이터와 절차를 검증할 수 있습니다.",
    "concept": "먼저 추가하고 마이그레이션한 다음, 이전 버전이 더 이상 필요하지 않게 된 후 기존 구조를 제거합니다."
  }
}
```
