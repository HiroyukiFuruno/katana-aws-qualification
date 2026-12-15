## fund-data-109
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 3095b1afb41aeb5aacd95365b2c3d19b001334fe69b0b2162b4be25c8bb74405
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
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Die Zeit ab dem angenommenen Ausfall bis zur möglichen Annahme von Bestellungen nach der Umschaltung auf das Wiederherstellungsziel messen.",
      "explanation": "Die Wiederherstellungszeit umfasst neben der Backup-Wiederherstellung auch Umschaltung und Funktionsprüfung des Bestellservice."
    },
    {
      "id": "B",
      "text": "Die Bestellanwendung mit dem Wiederherstellungsziel verbinden und erfolgreiche Testbestellungen sowie das Lesen der bei der Wiederherstellung vorhandenen Bestellungen prüfen.",
      "explanation": "Die für Nutzer erforderlichen Bestellvorgänge werden über die Anwendung am Wiederherstellungsziel geprüft."
    },
    {
      "id": "C",
      "text": "Bei erfolgreichem Wiederherstellungsjob annehmen, dass der Bestellservice wieder gestartet werden konnte.",
      "explanation": "Der Erfolg des Jobs bestätigt weder Anwendungsverbindung noch Bestellverarbeitung."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "Ein Betriebsteam eines Bestellservice übt den Ausfall der Bestelldatenbank. Es stellt ein Backup in einer anderen Datenbank wieder her und prüft, ob der Bestellservice innerhalb von 30 Minuten nach dem Ausfall wieder gestartet werden kann. Wählen Sie zwei erforderliche Prüfungen.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup-Wiederherstellungstests",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Sicherung und Wiederherstellung",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
