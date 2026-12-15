## fund-data-108
- locale: de
- revision: 2
- correct: B
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 8b28c5adada069ffa98dceef41583a8aa916fe0da80055a229556e082fef28cf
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Die Wiederherstellungszeit messen und mit dem RTO vergleichen",
      "explanation": "Damit lässt sich die erforderliche Zeit praktisch messen."
    },
    {
      "id": "B",
      "text": "Die Anzahl der Bestellungen nach der Wiederherstellung nicht überprüfen",
      "explanation": "Damit lässt sich die Konsistenz nicht beurteilen."
    },
    {
      "id": "C",
      "text": "Den Wiederherstellungszeitpunkt überprüfen und mit dem RPO vergleichen",
      "explanation": "Damit lässt sich überprüfen, wie weit die Wiederherstellung zurückreicht."
    },
    {
      "id": "D",
      "text": "Ein isoliertes Wiederherstellungsziel festlegen und testen",
      "explanation": "Zunächst ein Wiederherstellungsziel vorbereiten, das die Produktion nicht beeinträchtigt."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "Das Betriebsteam des Bestellservice überprüft zur Vorbereitung auf einen Ausfall, ob es Bestelldaten aus einer Datenbanksicherung wiederherstellen kann. Für die Wiederherstellungszeit und die zulässige Datenverlustmenge gibt es Ziele. Wählen Sie ein Verfahren aus, das für die Überprüfung falsch ist.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup-Wiederherstellungstests",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Wiederherstellungsziele",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
