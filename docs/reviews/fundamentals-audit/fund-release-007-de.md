## fund-release-007
- locale: de
- revision: 2
- correct: A
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 0ddaf5fd152016ecc24250831301addd3c344e2565ea865915950d87eeb6bf38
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
      "text": "Die Anwendungsversion von vor dem Fehler erneut bereitstellen",
      "explanation": "Mit diesem Vorgang wird die vorherige Ausführungskonfiguration wiederhergestellt."
    },
    {
      "id": "B",
      "text": "Korrekturen bereitstellen und dabei die aktuelle Version beibehalten",
      "explanation": "Dies ist eine Methode zum Veröffentlichen einer korrigierten Version, nicht zum Zurückkehren zur vorherigen Version."
    },
    {
      "id": "C",
      "text": "Fehlerprotokolle löschen",
      "explanation": "Die Anwendungsversion bleibt unverändert, und der Fehler wird nicht behoben."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "Die aktualisierte Version der Inventory-API hat einen Fehler verursacht. Es wurde bestätigt, dass die aktuellen Daten mit der vorherigen Version gelesen werden können. Wählen Sie einen Vorgang aus, der einem Rollback entspricht.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback und erneute Bereitstellung mit AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Bedeutung eines Rollbacks",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
