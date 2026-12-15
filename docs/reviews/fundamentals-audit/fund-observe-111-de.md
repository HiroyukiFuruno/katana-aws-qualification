## fund-observe-111
- locale: de
- revision: 3
- correct: A,D
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 92ec6f04c8aab76854b0ce78cb1aeb7906ec75d0ac610ad7c3ca49630012c593
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Allein aufgrund der gesunkenen CPU-Auslastung darauf schließen, dass auch die Wartezeit der Benutzer kürzer geworden ist.",
      "explanation": "Die Wartezeit der Benutzer und die Fehlerrate messen, um die tatsächlichen Auswirkungen zu überprüfen."
    },
    {
      "id": "B",
      "text": "Antwortzeiten und Fehlerraten vor und nach der Änderung vergleichen und dabei den Zielvorgang, die Länge des Aggregationszeitraums und die Auslastung gleich halten.",
      "explanation": "Wenn die Vergleichsbedingungen gleich bleiben, lässt sich die Auswirkung der Änderung leichter untersuchen."
    },
    {
      "id": "C",
      "text": "DatabaseConnectionsBorrowLatency von RDS Proxy vor und nach der Änderung vergleichen, um zu untersuchen, ob sich die Zeit zum Abrufen einer Datenbankverbindung durch den Proxy verkürzt hat.",
      "explanation": "Diese Metrik gibt in Mikrosekunden an, wie lange RDS Proxy zum Abrufen einer Datenbankverbindung benötigt hat. Die Antwortzeit der Bestellungs-API wird separat gemessen."
    },
    {
      "id": "D",
      "text": "Die Einstellungen aller Umgebungen gleichzeitig ändern und sich dabei ausschließlich darauf stützen, dass das Warten auf eine Verbindung und verzögerte Antworten gleichzeitig aufgetreten sind.",
      "explanation": "Allein das gleichzeitige Auftreten von Änderungen beweist die Ursache nicht. Eine Überprüfung in einigen Umgebungen kann die Auswirkungen begrenzen."
    },
    {
      "id": "E",
      "text": "Die Bedingungen der Änderung, die Ergebnisse und die noch ungeklärten Punkte dokumentieren.",
      "explanation": "So können die Entscheidungsgrundlagen später überprüft und dieselben Bedingungen bei einer weiteren Untersuchung reproduziert werden."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "Die Bestellungs-API verbindet sich über Amazon RDS Proxy mit Amazon RDS for PostgreSQL. Die Bestellbestätigung ist langsamer geworden, und das Betriebsteam vermutet, dass die Wartezeit, bis RDS Proxy eine Datenbankverbindung ausleiht, die Ursache ist. Wenn die Einstellungen des RDS-Proxy-Verbindungspools nur in einigen Umgebungen geändert werden, wählen Sie zwei falsche Methoden zur Überprüfung der Wirkung aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Metriken von Amazon RDS Proxy",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Überprüfung des Datenbankverbindungspools",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
