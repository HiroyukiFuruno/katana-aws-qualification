## fund-release-012
- locale: de
- revision: 2
- correct: B,E
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 4a8e701b7b05fd974d61ca6fe9986c2cb3b86be2dc79d5cc8bb7f07ca733954b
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
      "text": "Überprüfen Sie, ob die bisherige Version von der aktualisierten Version geschriebene Daten lesen kann.",
      "explanation": "Diese Überprüfung ist für ein Zurücksetzen der Anwendung erforderlich."
    },
    {
      "id": "B",
      "text": "Gehen Sie davon aus, dass durch die Bereitstellung der bisherigen Version auch die Schemaänderungen automatisch zurückgesetzt werden.",
      "explanation": "Durch die Bereitstellung der Anwendung wird die Datenbankstruktur nicht zurückgesetzt."
    },
    {
      "id": "C",
      "text": "Bereiten Sie ein Wiederherstellungsziel vor und überprüfen Sie, ob die Anwendung die wiederhergestellten Daten verwenden kann.",
      "explanation": "Sie können überprüfen, ob die Kombination aus Daten und Anwendung funktioniert."
    },
    {
      "id": "D",
      "text": "Legen Sie bei einer Wiederherstellung aus einer Sicherung fest, wie mit neuen Reservierungen umgegangen wird, die nach der Erstellung der Sicherung angelegt wurden.",
      "explanation": "Daten, die nach dem Wiederherstellungszeitpunkt erstellt wurden, können verloren gehen."
    },
    {
      "id": "E",
      "text": "Da die Sicherung erfolgreich erstellt wurde, verzichten Sie auf die Überprüfung des Wiederherstellungsverfahrens.",
      "explanation": "Das Vorhandensein einer Sicherung allein bestätigt weder das Wiederherstellungsverfahren noch den erforderlichen Zeitaufwand."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "Eine aktualisierte Version einer Reservierungs-API ändert auch die Datenstruktur. Das Betriebsteam plant, wie weit die Anwendung und die Daten im Falle eines Ausfalls zurückgesetzt werden können. Wählen Sie zwei falsche Annahmen aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Prescriptive Guidance: Änderungen am Datenbankschema",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Anwendungswiederherstellung und Datenwiederherstellung unterscheiden",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
