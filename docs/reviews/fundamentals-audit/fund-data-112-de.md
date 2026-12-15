## fund-data-112
- locale: de
- revision: 2
- correct: B,C
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 61dc100b1cbcbd53bbd813f64c5294b70c8e8456b8c7b89ee38d08c9e6fd02f1
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Überprüfen, ob die Anwendung mit dem neuen Wert eine Verbindung herstellen kann",
      "explanation": "Damit kann der Verbraucher nach der Aktualisierung überprüft werden."
    },
    {
      "id": "B",
      "text": "Den alten Wert zur Gegenüberstellung in ein Störungsprotokoll ausgeben",
      "explanation": "Der alte Wert ist ebenfalls ein Secret und darf nicht ausgegeben werden."
    },
    {
      "id": "C",
      "text": "Die Ausführungsrolle in eine Administratorrolle ändern",
      "explanation": "Übermäßige Berechtigungen sind nicht erforderlich."
    },
    {
      "id": "D",
      "text": "Überprüfen, ob der Wert weder in Protokollen noch in Fehlerantworten erscheint",
      "explanation": "Dadurch werden Leaks über Anzeigepfade verhindert."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "Der Verantwortliche für die Bestellanwendung überprüft deren Verhalten, nachdem die Datenbankanmeldedaten in AWS Secrets Manager rotiert wurden. Wählen Sie zwei falsche Überprüfungsmethoden aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rotationszeitpläne für AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Rotation von Secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
