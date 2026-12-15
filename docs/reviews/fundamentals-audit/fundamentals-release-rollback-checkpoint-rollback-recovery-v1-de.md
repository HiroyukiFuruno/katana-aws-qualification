## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 90d03b43820efae8db1a1fd03a7ebf7acc18cb8d4474a7f6555fa4b7c5e3b953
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "Die aktualisierte Version der Bestell-API enthält einen Fehler. Das Datenformat und die Abhängigkeiten wurden nicht geändert, und die vorherige Version läuft weiterhin. Wählen Sie eine Maßnahme, mit der die Benutzerverarbeitung am schnellsten wiederhergestellt wird.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Das Rollback-Verfahren auf die vorherige Version ausführen und die tatsächliche Bestellverarbeitung überprüfen",
      "explanation": "Da die Kompatibilität bestätigt wurde, kann zur vorherigen Version gewechselt werden."
    },
    {
      "id": "B",
      "text": "Bis zum Abschluss der Untersuchung weiter auf die aktualisierte Version umschalten",
      "explanation": "Dies ist ungeeignet, weil es die Auswirkungen des Vorfalls ausweitet."
    },
    {
      "id": "C",
      "text": "Sicherheitshalber alle Bestellungen zurückschreiben",
      "explanation": "Es gibt keinen Hinweis darauf, dass die Daten zurückgeschrieben werden müssen."
    },
    {
      "id": "D",
      "text": "Nur die Überwachungsbenachrichtigungen stoppen",
      "explanation": "Das Stoppen der Benachrichtigungen stellt die Benutzerverarbeitung nicht wieder her."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Rollback und erneute Bereitstellung in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Rückkehr zur vorherigen Version und Anwendung der korrigierten Version auswählen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Da die Kompatibilität bestätigt wurde, kann zur vorherigen Version gewechselt werden.",
    "concept": "Prüfen Sie vor der Anwendung der vorherigen Version deren Kompatibilität mit den Daten und Abhängigkeiten."
  }
}
```
