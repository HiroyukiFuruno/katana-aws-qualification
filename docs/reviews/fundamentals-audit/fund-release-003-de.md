## fund-release-003
- locale: de
- revision: 2
- correct: A,D
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 0077b51ca0c5cecc1248ad185901e1c49d2f9026b1788916887845253cc05609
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
      "text": "Den Anteil der Anfragen bestimmen, die zuerst an die aktualisierte Version gesendet werden",
      "explanation": "Dies ist eine Voraussetzung für die Auswahl einer Methode, mit der sich die Auswirkungen begrenzen lassen."
    },
    {
      "id": "B",
      "text": "Die Kompatibilität nicht untersuchen, selbst wenn die vorherige und die aktualisierte Version dieselben Daten verwenden",
      "explanation": "Die Kompatibilität gemeinsam genutzter Daten ist unabhängig von der Methode erforderlich."
    },
    {
      "id": "C",
      "text": "Auch ohne Überwachung alle Benutzer auf einmal umschalten",
      "explanation": "Das Erkennen von Anomalien und das Begrenzen ihrer Auswirkungen wird schwieriger."
    },
    {
      "id": "D",
      "text": "Die Kapazität für den Parallelbetrieb der Umgebungen und das Verfahren für den Rollback bestätigen",
      "explanation": "Damit lässt sich beurteilen, ob eine Methode zum Umschalten zwischen Umgebungen realisierbar ist."
    },
    {
      "id": "E",
      "text": "Annehmen, dass die Wahl einer Methode automatisch von jedem Ausfall wiederherstellen kann",
      "explanation": "Probleme mit Daten oder externen Abhängigkeiten müssen separat überprüft werden."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "Das Betriebsteam einer Reservierungs-API kann vorübergehend zusätzliche Kapazität nutzen, möchte aber die Auswirkungen auf die Benutzer begrenzen, falls eine neue Funktion fehlerhaft arbeitet. Wählen Sie zwei Maßnahmen aus, die bei der Auswahl einer Methode durchgeführt werden sollten.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bereitstellungscontroller und -strategien von Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Eine Bereitstellungsmethode anhand der Anforderungen auswählen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
