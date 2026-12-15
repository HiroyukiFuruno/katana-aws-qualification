## fund-release-010
- locale: ko
- revision: 2
- correct: A
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 55b440d7fa69d40b254bb5d98e8f6c4c751fe8e0177f36f36990b6f1bac6f750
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
      "text": "새 열을 추가하고 마이그레이션 기간 동안 이전 열도 사용할 수 있게 유지합니다.",
      "explanation": "이전 애플리케이션과 새 애플리케이션이 동시에 실행되어도 데이터를 처리할 수 있습니다."
    },
    {
      "id": "B",
      "text": "먼저 이전 열을 삭제한 다음 업데이트된 버전을 배포합니다.",
      "explanation": "마이그레이션 중에는 이전 버전이 이전 열을 사용할 수 없어 처리가 실패합니다."
    },
    {
      "id": "C",
      "text": "데이터 마이그레이션이 완료되었는지 확인하지 않고 이전 열을 삭제합니다.",
      "explanation": "마이그레이션 중 누락된 데이터가 있으면 값이 손실될 수 있습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "멤버십 API 담당자가 이전 버전과 업데이트된 버전을 나란히 실행하면서 회원 데이터의 열 이름을 변경합니다. 안전한 절차를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 규범 지침: 데이터베이스 스키마 변경",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "이전 버전과 새 버전이 모두 사용할 수 있는 열 유지",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
