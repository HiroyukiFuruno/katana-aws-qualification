## fundamentals.core-services.checkpoint.database.v1
- locale: de
- revision: 2
- correct: B
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 7eb95ece3ff50d04af469471e34304f495799ca686bfb2dc18dba010c46f1975
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 固定キー中心で結合/複数行トランザクションが不要ならDynamoDBを比較する。顧客ID・日時検索、結合、同時更新の条件ではBが第一候補になる。
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "Ein Entwickler sucht Bestellungen nach Kunden-ID und Datum und führt Verknüpfungen zwischen mehreren Tabellen durch. Für gleichzeitige Aktualisierungen von Bestellungen und Details sind Transaktionen erforderlich. Wählen Sie einen Dienst, den Sie zuerst in Betracht ziehen sollten.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "RDS in Betracht ziehen und die relationalen Anforderungen prüfen",
      "explanation": "Verknüpfungen und Transaktionen sind die Vergleichskriterien."
    },
    {
      "id": "A",
      "text": "DynamoDB unabhängig von den Anforderungen immer auswählen",
      "explanation": "Wählen Sie DynamoDB, nachdem Sie das Schlüssel-Design geprüft haben."
    },
    {
      "id": "C",
      "text": "Nur anhand von S3-Dateinamen verknüpfen",
      "explanation": "S3 stellt keine relationalen Verknüpfungen bereit."
    },
    {
      "id": "D",
      "text": "EBS direkt als gemeinsame Datenbank über mehrere AZs verwenden",
      "explanation": "EBS bietet keine Datenbankabfragefunktionen."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "Übersicht über AWS-Datenbankdienste",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Datenbank: Auswahl anhand der Abfragen",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
