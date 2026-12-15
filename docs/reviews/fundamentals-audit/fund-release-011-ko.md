## fund-release-011
- locale: ko
- revision: 3
- correct: B
- asset SHA: 1899c6d2925a738e993680f1fb2d722558574161d52fc7ae7d218ae7e6956d76
- question SHA: 165cb626c2caf6f3b8dc94f95f03ed0c7bd6cc470ded2222f64c7a2f4c264d5b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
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
      "text": "09:00 이후 원래 데이터베이스에서 접수한 주문을 식별한다.",
      "explanation": "복원 시점의 상태와 그 이후 접수된 주문의 차이를 파악할 수 있습니다."
    },
    {
      "id": "B",
      "text": "복원이 완료되었으므로 09:00 이후의 주문도 모두 복원된 데이터베이스에 들어 있다고 판단한다.",
      "explanation": "09:00 시점의 스냅샷을 복원했으므로 그 이후 접수된 주문은 복원에 포함되지 않습니다."
    },
    {
      "id": "C",
      "text": "전환 전에 원래 데이터베이스와 복원된 데이터베이스의 주문을 대조하고 복원된 데이터베이스에 반영할 차이와 절차를 정한다.",
      "explanation": "전환 후에도 이미 접수된 주문을 처리할 수 있게 합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "주문 서비스 운영 담당자가 09:00 시점의 데이터베이스 스냅샷에서 별도의 데이터베이스로 복원했습니다. 원래 서비스는 09:00 이후에도 주문을 계속 접수했고, 아직 복원된 데이터베이스로 전환하지 않았습니다. 접수한 주문을 잃지 않고 전환하려면 어떤 판단이 잘못되었습니까? 하나를 고르세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS 스냅샷에서 복원",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "백업 후 접수된 주문",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
