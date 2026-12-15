## fund-release-010
- locale: de
- revision: 2
- correct: A
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 266e8b0018f66782bc43c5b8ba4dffbec8ae0d3d5de9c8c75bdc56db59a085c7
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Fügen Sie die neue Spalte hinzu und halten Sie die alte Spalte während der Migration verfügbar.",
      "explanation": "Die Daten können verarbeitet werden, auch wenn die alte und die neue Anwendung gleichzeitig ausgeführt werden."
    },
    {
      "id": "B",
      "text": "Löschen Sie zuerst die alte Spalte und stellen Sie anschließend die aktualisierte Version bereit.",
      "explanation": "Während der Migration kann die bisherige Version die alte Spalte nicht verwenden, sodass die Verarbeitung fehlschlägt."
    },
    {
      "id": "C",
      "text": "Löschen Sie die alte Spalte, ohne zu bestätigen, dass die Datenmigration abgeschlossen ist.",
      "explanation": "Wenn bei der Migration Daten übersehen werden, können Werte verloren gehen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "Die für die Mitglieder-API verantwortliche Person benennt eine Spalte in den Mitgliederdaten um, während die bisherige und die aktualisierte Version parallel ausgeführt werden. Wählen Sie ein sicheres Vorgehen aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Prescriptive Guidance: Änderungen am Datenbankschema",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Spalten beibehalten, die von alten und neuen Versionen verwendet werden können",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
