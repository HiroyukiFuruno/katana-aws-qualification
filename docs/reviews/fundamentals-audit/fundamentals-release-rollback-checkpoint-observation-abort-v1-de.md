## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: de
- revision: 4
- correct: D
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: 36ca08a889527ea7930e08fda65253318f17770a9a42f7d621686c3d08e36706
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Der Betreiber einer Bestell-API hat vor dem Canary-Rollout festgelegt, dass der Rollout gestoppt und auf die vorherige Version zurückgegangen wird, wenn die Bestellabschlussrate der neuen Version unter den Grenzwert fällt. Bei der neuen Version, die 5 % der Produktionsanfragen verarbeitet, wurden die für die Entscheidung erforderlichen Fälle beobachtet; die Bestellabschlussrate liegt unter dem Grenzwert. Welche erste Maßnahme soll der Mitarbeiter ergreifen?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Die an die neue Version gesendeten Anfragen auf den gesamten Datenverkehr ausweiten.",
      "explanation": "Damit würden bei erfüllter Abbruchbedingung mehr Nutzer demselben Problem ausgesetzt."
    },
    {
      "id": "B",
      "text": "Die Überwachung der Bestellabschlussrate stoppen und den Rollout fortsetzen.",
      "explanation": "Das Abschalten der Überwachung behebt die Verschlechterung der Abschlussrate nicht."
    },
    {
      "id": "C",
      "text": "Die vorherige Version stoppen und vollständig auf die neue Version umstellen.",
      "explanation": "Dadurch würde der Verarbeitungspfad verloren gehen, mit dem auf die vorherige Version zurückgegangen werden kann."
    },
    {
      "id": "D",
      "text": "Die Ausweitung des Rollouts stoppen und die Anfragen nach dem festgelegten Verfahren zur vorherigen Version zurückleiten.",
      "explanation": "Die vorab festgelegte Bedingung ist erfüllt, sodass eine Ausweitung der Auswirkungen verhindert werden kann."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Konfiguration von Alarmen und Rollback in AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Bedingungen für die Ausweitung des Veröffentlichungsumfangs und den Abbruch festlegen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Da die Abbruchbedingungen erfüllt sind, kann die Wiederherstellung beginnen, ohne die Auswirkungen auszuweiten.",
    "concept": "Legen Sie vor der Veröffentlichung die Überwachungselemente, den Beobachtungszeitraum und die Abbruchbedingungen fest."
  }
}
```
