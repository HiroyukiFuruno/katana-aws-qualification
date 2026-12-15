## fund-release-005
- locale: de
- revision: 3
- correct: B,C
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 47e4fabdddff7ad7dfa923f50a992adffd6ad7e642784e14ccceecb58eb2b999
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
      "text": "Den Rollout nicht ausweiten, die Logs und den Messpfad prüfen und die Bestellabschlussrate der neuen Version erneut messen.",
      "explanation": "Wenn die Messung wieder funktioniert, lässt sich beurteilen, ob die Voraussetzung für die schrittweise Ausweitung erfüllt ist."
    },
    {
      "id": "B",
      "text": "Da die Bestellabschlussrate der neuen Version nicht aufgezeichnet wird, davon ausgehen, dass sie nicht unter dem Grenzwert liegt.",
      "explanation": "Ohne Messwert ist kein Vergleich mit dem Grenzwert möglich."
    },
    {
      "id": "C",
      "text": "Wenn die Bestellabschlussrate insgesamt mindestens dem Grenzwert entspricht, die neue Version ebenfalls als ausreichend ansehen und den Rest umschalten.",
      "explanation": "Da die neue Version nur 5 % verarbeitet, können Fehler der neuen Version in den Erfolgszahlen der vorherigen Version untergehen."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "Der für die Aktualisierung der Bestell-API zuständige Mitarbeiter hat 5 % der Produktionsanfragen an die neue Version gesendet. In den Logs ist bestätigt, dass die neue Version Anfragen verarbeitet, aber ihre Bestellabschlussrate kann nicht gemessen werden. Voraussetzung für eine Ausweitung des Rollouts ist, dass die Bestellabschlussrate der neuen Version mindestens dem vorab festgelegten Grenzwert entspricht. Welche zwei Aussagen sind in dieser Situation falsch?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Konfiguration von Alarmen und Rollback für AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Wenn Überwachungsdaten fehlen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
