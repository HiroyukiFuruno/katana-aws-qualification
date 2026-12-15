## fund-release-006
- locale: de
- revision: 2
- correct: B,E
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: f415637d2c374793309362525a7894ad1d1438c96d5053171642244b90704b23
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
      "text": "Die Erfolgsraten der Lieferregistrierung für die aktualisierte und die vorherige Version getrennt prüfen",
      "explanation": "So lassen sich Fehler in Verarbeitungen erkennen, die sich auf Benutzer auswirken."
    },
    {
      "id": "B",
      "text": "Annehmen, dass keine Anomalie vorliegt, weil der Gesamtdurchschnitt stabil ist",
      "explanation": "Fehler, die auf einen Teilbereich begrenzt sind, lassen sich am Gesamtdurchschnitt nicht erkennen."
    },
    {
      "id": "C",
      "text": "Die Umstellung auf die aktualisierte Version stoppen, wenn die Fehler die Abbruchbedingungen erfüllen",
      "explanation": "So kann die Ursache untersucht werden, ohne den Umfang der Auswirkungen zu vergrößern."
    },
    {
      "id": "D",
      "text": "Die verantwortliche Person die Wiederherstellungsprozedur und den Zeitpunkt des Beginns der Anomalie prüfen lassen",
      "explanation": "Das unterstützt Entscheidungen zur Wiederherstellung und die anschließende Untersuchung."
    },
    {
      "id": "E",
      "text": "Fehlerhafte Vorgänge ausschließen und die Veröffentlichung fortsetzen, bis die Erfolgsrate wieder steigt",
      "explanation": "Wenn Fehler aus der Aggregation ausgeschlossen werden, ist ihre Auswirkung auf Benutzer nicht mehr sichtbar."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "Die aktualisierte Version der Delivery API verarbeitet einen Teil des Produktionsdatenverkehrs. Die durchschnittliche Antwortzeit der gesamten API ist stabil, aber nur bei der aktualisierten Version haben die Fehler bei der Lieferregistrierung zugenommen. Wählen Sie in dieser Situation zwei falsche Einschätzungen aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Konfiguration von Alarmen und Rollback für AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Durch den Gesamtdurchschnitt verborgene Fehler",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
