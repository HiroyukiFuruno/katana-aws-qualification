## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: de
- revision: 2
- correct: C
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 08af99c81448bc81a1497fb3ea6a970aaa36574fd0b0b2ca8503396dca025776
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "Das Betriebsteam der Bestell-API möchte die aktualisierte Version zunächst mit nur 5 % der Produktionsanfragen überprüfen und erst danach alle Anfragen umschalten. Wählen Sie eine Methode, die diese Anforderung direkt erfüllt.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Stapelweises Ersetzen von Aufgaben",
      "explanation": "Beim Ersetzen aller Aufgaben auf einmal lässt sich die Auswirkung nicht auf die anfänglichen 5 % begrenzen."
    },
    {
      "id": "B",
      "text": "Gleichzeitige Umschaltung aller Anfragen",
      "explanation": "Es bleibt keine Zeit, den tatsächlichen Datenverkehr anhand eines Teilbereichs zu überprüfen."
    },
    {
      "id": "C",
      "text": "Canary-Bereitstellung",
      "explanation": "Dabei wird zunächst nur ein Teil der Anfragen an die aktualisierte Version gesendet."
    },
    {
      "id": "D",
      "text": "Datenbanksicherung",
      "explanation": "Eine Sicherung dient als Vorbereitung auf die Wiederherstellung; sie verteilt keinen Datenverkehr."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Bereitstellungscontroller und -strategien von Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Umfang des Datenverkehrs und Umschaltmethode auswählen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Dabei wird zunächst nur ein Teil der Anfragen an die aktualisierte Version gesendet.",
    "concept": "Unterscheiden Sie zwischen dem Ersetzen von Aufgaben und dem Umschalten des Ziels, an das der Datenverkehr der Benutzer gesendet wird."
  }
}
```
