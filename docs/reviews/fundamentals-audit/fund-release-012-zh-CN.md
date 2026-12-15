## fund-release-012
- locale: zh-CN
- revision: 2
- correct: B,E
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 8585d82bdb5baef024658e11ad2cb8058724cc1623cd4db88b6bfd5ba10cec71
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "确认旧版本能否读取更新版本写入的数据。",
      "explanation": "这是应用程序回滚所必需的确认。"
    },
    {
      "id": "B",
      "text": "认为只要应用旧版本，架构更改也会自动回滚。",
      "explanation": "部署应用程序不会恢复数据库结构。"
    },
    {
      "id": "C",
      "text": "准备恢复目标，并确认应用程序可以使用恢复的数据。",
      "explanation": "可以验证数据与应用程序的组合能够正常运行。"
    },
    {
      "id": "D",
      "text": "从备份恢复时，决定如何处理备份后创建的新预约。",
      "explanation": "恢复时间点之后创建的数据可能会丢失。"
    },
    {
      "id": "E",
      "text": "由于备份已成功创建，因此省略对恢复步骤的验证。",
      "explanation": "仅有备份并不能确认恢复步骤和所需时间。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "预约 API 的更新版本还会更改数据结构。运维团队正在规划发生故障时应用程序和数据最多可以恢复到什么程度。请选择两个错误的想法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 规范性指导：数据库架构变更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "区分应用程序恢复和数据恢复",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
