## fund-release-002
- locale: de
- revision: 2
- correct: C
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: ced5c9b80749c982c758107fa3255e5908018403387239a5ef0dfe1fd0ac77fa
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Sie können die neue Umgebung validieren, bevor Sie die Benutzer umschalten",
      "explanation": "Sie können die neue Umgebung vorbereiten, während die aktuelle Umgebung weiter ausgeführt wird."
    },
    {
      "id": "B",
      "text": "Die Kapazität der beiden gleichzeitig ausgeführten Umgebungen überprüfen",
      "explanation": "Es ist genügend Kapazität erforderlich, um beide Umgebungen vorübergehend auszuführen."
    },
    {
      "id": "C",
      "text": "Wenn Sie die Benutzer zurückschalten, werden Änderungen an gemeinsam genutzten Daten automatisch zurückgesetzt",
      "explanation": "Das Zurückschalten des Datenverkehrs ändert die Daten nicht."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "Die für den Betrieb einer Reservierungs-API zuständige Person führt die aktuelle und die aktualisierte Umgebung parallel aus und schaltet den Benutzerverkehr nach der Validierung auf die aktualisierte Umgebung um. Wählen Sie eine falsche Beschreibung von Blue/Green aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bereitstellungscontroller und -strategien von Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Umschalten zwischen zwei Umgebungen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
