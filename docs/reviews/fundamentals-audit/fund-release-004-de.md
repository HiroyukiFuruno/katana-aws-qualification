## fund-release-004
- locale: de
- revision: 3
- correct: A,C
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 4da8f6d650e982366f0891cbbcc162ade1349cd032ab01478632cfbc3c9aa327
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
      "text": "Der Beobachtungszeitraum sowie die Fehlerquoten- oder Antwortzeitgrenzwerte zum Stoppen der Ausweitung",
      "explanation": "So kann im Voraus festgelegt werden, wie die Metriken bewertet werden."
    },
    {
      "id": "B",
      "text": "Eine Richtlinie, die aktualisierte Version trotz auftretender Anomalien zum geplanten Zeitpunkt vollständig zu veröffentlichen",
      "explanation": "Die festgelegten Sicherheitsbedingungen müssen Vorrang vor dem Veröffentlichungszeitpunkt haben."
    },
    {
      "id": "C",
      "text": "Die Vorgänge und Metriken, die zwischen der aktualisierten und der vorherigen Version verglichen werden sollen",
      "explanation": "Dadurch lassen sich Unterschiede bei demselben Vorgang erkennen, sodass Fehler der aktualisierten Version weniger leicht übersehen werden als bei einer Betrachtung nur der Gesamtdurchschnitte."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "Die für die Search API verantwortliche Person veröffentlicht eine aktualisierte Version für einen Teil der Produktionsanfragen. Wählen Sie zwei Dinge aus, die vor der Veröffentlichung festgelegt werden sollten, um durch die aktualisierte Version verursachte Anomalien frühzeitig zu erkennen.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Konfiguration von Alarmen und Rollback für AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Vor der Veröffentlichung festzulegende Abbruchbedingungen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
