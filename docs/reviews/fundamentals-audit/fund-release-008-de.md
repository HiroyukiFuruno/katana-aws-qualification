## fund-release-008
- locale: de
- revision: 3
- correct: C
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 9f2249bcafdd0075ede78d592e61d04a4cb8a3be29814c5b4952145c20a88f3e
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
      "text": "Die von der neuen Version gespeicherten Reservierungen ermitteln und prüfen, welche Nutzerabfragen betroffen sind.",
      "explanation": "Da auch bereits geschriebene Daten berücksichtigt werden müssen, ist der Auswirkungsbereich zu untersuchen."
    },
    {
      "id": "B",
      "text": "Eine korrigierte Version bereitstellen, die das neue Format lesen kann, und prüfen, ob sowohl vorhandene Reservierungen als auch die von der neuen Version gespeicherten Reservierungen abgefragt werden können.",
      "explanation": "Damit lässt sich eine Wiederherstellung prüfen, bei der alte und neue Daten erhalten bleiben."
    },
    {
      "id": "C",
      "text": "Davon ausgehen, dass ein Zurückleiten des Datenverkehrs zur vorherigen Version das Format der gespeicherten Reservierungsdaten automatisch in das alte Format zurückändert.",
      "explanation": "Das Umschalten des Anfrageziels ändert bereits gespeicherte Daten nicht."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "Der für den Betrieb der Reservierungs-API zuständige Mitarbeiter stellt fest, dass die neue Version einige Reservierungen in einem Format gespeichert hat, das die vorherige Version nicht lesen kann. Welche Entscheidung ist falsch, wenn die Abfrage von Reservierungen wiederhergestellt werden soll, ohne gespeicherte Reservierungen zu verlieren? Wählen Sie eine aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rollback und erneute Bereitstellung mit AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Daten ändern sich bei einem Rollback nicht",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
