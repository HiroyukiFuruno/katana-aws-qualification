## fund-release-009
- locale: de
- revision: 2
- correct: A,D
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 1f350d4b4e187192362b38a04dc0afbcbbb9e5ab9c3b9dc46d7bf823b5a2338b
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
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
      "text": "Überprüfen, ob das Erstellen und Abrufen tatsächlicher Bestellungen erfolgreich ist",
      "explanation": "Damit lässt sich bestätigen, dass die für das Geschäft erforderlichen Vorgänge wiederhergestellt wurden."
    },
    {
      "id": "B",
      "text": "Allein aufgrund des abgeschlossenen Umschaltvorgangs von einer Wiederherstellung ausgehen",
      "explanation": "Es muss separat überprüft werden, ob die Verarbeitung tatsächlich wiederhergestellt wurde."
    },
    {
      "id": "C",
      "text": "Alle während des Fehlers erstellten Bestellungen löschen",
      "explanation": "Wenn Bestellungen gelöscht werden, ohne festzustellen, ob sie noch nicht verarbeitet oder doppelt vorhanden sind, können gültige Bestellungen verloren gehen."
    },
    {
      "id": "D",
      "text": "Während des Fehlers gespeicherte Bestellungen von erneut zu verarbeitenden Bestellungen unterscheiden",
      "explanation": "Damit lässt sich der Umfang der Auswirkungen des Deployment-Rollbacks auf die Daten bestätigen."
    },
    {
      "id": "E",
      "text": "Die Überwachungsmetriken nicht überprüfen, weil die vorherige Version wiederhergestellt wurde",
      "explanation": "Auch die vorherige Version funktioniert in der aktuellen Umgebung nicht unbedingt problemlos."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "Die Orders-API, bei der eine Anomalie in der Gebührenberechnung auftrat, wurde auf die vorherige Version zurückgesetzt. Wählen Sie zwei Vorgehensweisen aus, mit denen das Betriebsteam bestätigen soll, dass die Auswirkungen auf die Benutzer behoben sind.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback und erneute Bereitstellung mit AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Den Dienst nach einem Rollback überprüfen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
