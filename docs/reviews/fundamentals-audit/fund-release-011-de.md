## fund-release-011
- locale: de
- revision: 3
- correct: B
- asset SHA: abbaa562438be29678fe310f6a724b37def4dccf6e86a71879819dec598e3e37
- question SHA: b38d7846b5d71e4a7e3a113abd0d342122687aee2c113dc7dc539071ea7c6a29
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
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
      "text": "Die Bestellungen ermitteln, die nach 09:00 in der ursprünglichen Datenbank angenommen wurden.",
      "explanation": "So lassen sich der Zustand des Wiederherstellungsziels und die danach angenommenen Bestellungen unterscheiden."
    },
    {
      "id": "B",
      "text": "Da die Wiederherstellung abgeschlossen ist, davon ausgehen, dass auch alle Bestellungen nach 09:00 in der wiederhergestellten Datenbank enthalten sind.",
      "explanation": "Wiederhergestellt wurde der Snapshot vom Stand 09:00; danach angenommene Bestellungen sind darin nicht enthalten."
    },
    {
      "id": "C",
      "text": "Vor der Umschaltung die Bestellungen in der ursprünglichen und der wiederhergestellten Datenbank abgleichen und die zu übertragenden Änderungen sowie das Verfahren festlegen.",
      "explanation": "Dadurch können angenommene Bestellungen auch nach der Umschaltung berücksichtigt werden."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "Der Betreiber eines Bestellservice hat einen Datenbank-Snapshot vom Stand 09:00 in eine andere Datenbank wiederhergestellt. Der ursprüngliche Service nahm auch nach 09:00 weiterhin Bestellungen an, und die Umschaltung auf die wiederhergestellte Datenbank ist noch nicht erfolgt. Welche Entscheidung ist falsch, wenn die angenommenen Bestellungen nicht verloren gehen sollen?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Wiederherstellung aus einem Amazon-RDS-Snapshot",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Nach der Sicherung aufgegebene Bestellungen",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
