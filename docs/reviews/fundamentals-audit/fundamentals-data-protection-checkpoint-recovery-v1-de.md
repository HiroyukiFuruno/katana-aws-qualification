## fundamentals.data-protection.checkpoint.recovery.v1
- locale: de
- revision: 2
- correct: B
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 1e6d14e5f7c2ad2529dd0c84c378dfa1198ecfa83159de74b82a936c7b77f523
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Sicherungserfolg und Wiederherstellbarkeit getrennt überprüfen",
  "prompt": "Ein Datenbankadministrator hat bestätigt, dass die Sicherung erfolgreich erstellt wurde. Es wurde noch nicht überprüft, ob die Auftragsverarbeitung innerhalb des Wiederherstellungszeitiels (RTO) wieder aufgenommen werden kann. Wählen Sie die nächste durchzuführende Überprüfung.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Die Erfolgsmeldung als Prüfprotokoll verwenden und den Vorgang beenden.",
      "explanation": "Dies weist die Wiederherstellbarkeit nicht nach."
    },
    {
      "id": "B",
      "text": "In ein isoliertes Ziel wiederherstellen und die benötigte Zeit, die Integrität sowie die Anwendungsverbindung protokollieren.",
      "explanation": "Damit lässt sich das Ziel mit dem gemessenen Ergebnis vergleichen."
    },
    {
      "id": "C",
      "text": "Die Produktionsdaten löschen und eine Wiederherstellung versuchen.",
      "explanation": "Dies ist kein sicherer Test."
    },
    {
      "id": "D",
      "text": "Den RTO an das gemessene Ergebnis anpassen.",
      "explanation": "Zuerst muss eine Messung durchgeführt werden."
    }
  ],
  "source": {
    "label": "AWS Backup-Wiederherstellungstests",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "Damit lässt sich das Ziel mit dem gemessenen Ergebnis vergleichen.",
    "concept": "Überprüfung der Wiederherstellung"
  }
}
```
