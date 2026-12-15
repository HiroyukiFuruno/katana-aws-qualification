## fundamentals.core-services.checkpoint.composition.v1
- locale: de
- revision: 2
- correct: B,C
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 931317768e670678fbaf15e1e16944bf4c052135cefbc6d362748996a1839644
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "Ein E-Commerce-Entwicklungsteam entwirft Funktionen zum Speichern und Transformieren von Produktbildern sowie zum Durchsuchen von Bestellungen durch Mitarbeitende. Wählen Sie jeweils eine geeignete Aufteilung der Verantwortlichkeiten für die Bildspeicherung und die Auftragssuche aus, insgesamt zwei Optionen.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Die Bildspeicherung S3-Objekten zuweisen",
      "explanation": "Bilder können anhand eines Schlüssels gespeichert und abgerufen werden."
    },
    {
      "id": "C",
      "text": "Die Auftragssuche anhand der Anforderungen von RDS oder DynamoDB vergleichen",
      "explanation": "Die Sucheigenschaften als Grundlage für die Datenbankauswahl verwenden."
    },
    {
      "id": "A",
      "text": "Alle Anforderungen in manuell verwalteten Dateien auf EBS zusammenfassen",
      "explanation": "Dies ignoriert den Unterschied zwischen Speicherformaten und Abfragen."
    },
    {
      "id": "D",
      "text": "Die Bildtransformation ausschließlich mit der Datenbanksuchfunktion ausführen",
      "explanation": "Die Transformation ist eine Aufgabe der Rechenverarbeitung."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Kombination: Anforderungen in Verantwortlichkeiten aufteilen",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
