## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: de
- revision: 2
- correct: C,D
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 4852e9c069c6b155efe290f246b4d73d21c8a81c16d127c236139fff51757b00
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "Die alte und die neue Bestell-API laufen gleichzeitig. Sie ändern die Spalte, in der Lieferziele gespeichert werden. Wählen Sie zwei Maßnahmen aus, die das Betriebsteam für eine sichere Migration und Wiederherstellung durchführen sollte.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Die alte Spalte löschen, während die vorherige Version noch ausgeführt wird",
      "explanation": "Wenn die vorherige Version diese Spalte verwendet, schlägt die Verarbeitung fehl."
    },
    {
      "id": "B",
      "text": "Datenbankänderungen nicht protokollieren",
      "explanation": "Ein Änderungsverlauf wird benötigt, um Vorfälle zu untersuchen und zu entscheiden, wie das System wiederhergestellt werden soll."
    },
    {
      "id": "C",
      "text": "Die neue Spalte hinzufügen und die Lese- und Schreibvorgänge der alten und neuen Version im Voraus testen",
      "explanation": "Damit wird überprüft, ob die vorherige und die aktualisierte Version dieselbe Datenbank verwenden können."
    },
    {
      "id": "D",
      "text": "Aus einer Sicherung in einer separaten Umgebung wiederherstellen und versuchen, die Bestelldaten zu überprüfen",
      "explanation": "Damit werden die nach der Wiederherstellung benötigten Daten und Verfahren überprüft."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS Prescriptive Guidance: Änderungen am Datenbankschema",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Eine Datenstruktur erstellen, die von alten und neuen Anwendungen verwendet werden kann",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Damit wird überprüft, ob die vorherige und die aktualisierte Version dieselbe Datenbank verwenden können. Damit werden die nach der Wiederherstellung benötigten Daten und Verfahren überprüft.",
    "concept": "Fügen Sie zuerst die neue Struktur hinzu und migrieren Sie die Daten. Entfernen Sie anschließend die alte Struktur, sobald die vorherige Version nicht mehr benötigt wird."
  }
}
```
