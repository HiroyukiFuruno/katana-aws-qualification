## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: zh-CN
- revision: 2
- correct: C,D
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 4ffa6095a0bb94df6d8760086ea54c752efd4dee0d1f68124e89d2abeb0746ac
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "在新旧订单 API 同时运行的状态下，您要更改用于保存配送地址的列。请选择运营人员为确保迁移和恢复安全而应采取的两项措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "在旧版本仍在运行期间删除旧列",
      "explanation": "如果旧版本正在使用该列，处理就会失败。"
    },
    {
      "id": "B",
      "text": "不记录数据库更改",
      "explanation": "发生异常时，需要变更历史来调查问题并决定如何恢复。"
    },
    {
      "id": "C",
      "text": "添加新列，并预先测试新旧版本的读写操作",
      "explanation": "这可以验证旧版本和更新版本能否使用同一个数据库。"
    },
    {
      "id": "D",
      "text": "将备份恢复到另一个环境，并尝试确认订单数据",
      "explanation": "这可以验证恢复后所需的数据和操作步骤。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS 规范性指导：数据库架构更改",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "创建新旧应用程序都能使用的数据结构",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "这可以验证旧版本和更新版本能否使用同一个数据库。这可以验证恢复后所需的数据和操作步骤。",
    "concept": "先添加并迁移，等旧版本不再需要后再删除旧结构。"
  }
}
```
