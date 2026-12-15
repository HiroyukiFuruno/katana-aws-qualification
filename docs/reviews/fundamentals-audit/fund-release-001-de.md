## fund-release-001
- locale: de
- revision: 2
- correct: A
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 3fcde2deef22be7d833566dc8b6fa97e84185b3ec7a5db2007b6dca20d91ce4e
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
      "text": "Bei einem Canary-Deployment die übrigen Anfragen mit der derzeit ausgeführten Version verarbeiten",
      "explanation": "Sie können die Ergebnisse der aktualisierten Version überprüfen und dabei den anfänglichen Umfang der Freigabe begrenzen."
    },
    {
      "id": "B",
      "text": "Alle Instanzen der derzeit ausgeführten Version vor der Freigabe der aktualisierten Version stoppen",
      "explanation": "Wenn die derzeit ausgeführte Version gestoppt wird, können die übrigen Anfragen nicht verarbeitet werden."
    },
    {
      "id": "C",
      "text": "Bei einem Rolling Update immer alle Aufgaben gleichzeitig austauschen",
      "explanation": "Bei einem Rolling Update werden die Aufgaben nacheinander ersetzt."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "Die für die Aktualisierung einer Zahlungs-API zuständige Person sendet zunächst einen Teil der Produktionsanfragen an die aktualisierte Version und überprüft die Ergebnisse. Wählen Sie eine korrekte Beschreibung dieser Methode aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bereitstellungscontroller und -strategien von Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Methode für die schrittweise Freigabe an einen kleinen Anteil",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
