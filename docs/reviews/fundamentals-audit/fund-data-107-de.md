## fund-data-107
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: c453e61d296308e8ed015d179a0f8f840e3dc4472389b082ed37a0dc21f51cc5
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Die Erfolgsmeldung speichern und den Vorgang beenden.",
      "explanation": "Eine erfolgreiche Erstellung allein belegt nicht die Nutzbarkeit."
    },
    {
      "id": "B",
      "text": "Unbedingt eine Wiederherstellung mit Überschreiben in der Produktionsdatenbank durchführen.",
      "explanation": "Dies ist kein sicheres Testverfahren."
    },
    {
      "id": "C",
      "text": "In ein isoliertes Ziel wiederherstellen und Integrität sowie die Verbindung zur Anwendung überprüfen.",
      "explanation": "Dies lässt sich durch eine tatsächliche Wiederherstellung und eine Nutzbarkeitsprüfung verifizieren."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "Der AWS Backup-Auftrag war erfolgreich. Wählen Sie zwei falsche nächste Schritte zur Überprüfung der Wiederherstellbarkeit aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup-Wiederherstellungstest",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Wiederherstellungstest",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
