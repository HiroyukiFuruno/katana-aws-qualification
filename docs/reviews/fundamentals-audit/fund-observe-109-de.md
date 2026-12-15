## fund-observe-109
- locale: de
- revision: 3
- correct: A,D
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 209ca1a3b218f9784ad07691c9dde4d35dbb55e611d62600d1e886b7801640f5
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Festlegen, welche Ergebnisse der Bestätigungsaktion als erfolgreich zählen, sowie des Zielwerts für die Erfolgsquote und des Bewertungszeitraums.",
      "explanation": "Damit ist klar, was als Zähler und Nenner zählt und für welchen Zeitraum die Ergebnisse mit dem Ziel verglichen werden."
    },
    {
      "id": "B",
      "text": "Die Ergebnisse eines Kalendermonats und die Ergebnisse der letzten 28 Tage als Ergebnisse desselben Zeitraums behandeln.",
      "explanation": "Start- und Enddaten unterscheiden sich, sodass möglicherweise unterschiedliche Anforderungen enthalten sind."
    },
    {
      "id": "C",
      "text": "Nur Benachrichtigungen an die verantwortliche Person einrichten und kein Prüfverfahren nach der Benachrichtigung festlegen.",
      "explanation": "Auch nach einer Benachrichtigung ist dann nicht klar, was zuerst geprüft werden soll."
    },
    {
      "id": "D",
      "text": "Ein Verfahren festlegen, mit dem unterschieden wird, ob keine Bestellungen eingegangen sind oder die Messung ausgefallen ist, wenn keine Daten eintreffen, und es nach der Benachrichtigung verfügbar machen.",
      "explanation": "Aus fehlenden Daten lässt sich nicht schließen, dass die Erfolgsquote erreicht wurde. Wer zwischen fehlenden Bestellungen und einer ausgefallenen Messung unterscheidet, kann gezielt reagieren."
    },
    {
      "id": "E",
      "text": "Die Gesamtzahl der betroffenen Anforderungen nicht zählen und die Zielerreichung nur anhand der Anzahl erfolgreicher Anforderungen beurteilen.",
      "explanation": "Mit der Anzahl erfolgreicher Anforderungen allein lässt sich keine Erfolgsquote berechnen."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "Die für den Betrieb der Bestell-API verantwortliche Person bewertet mit einem anforderungsbasierten SLO von Amazon CloudWatch Application Signals, ob der Anteil erfolgreicher Bestätigungsanforderungen das Ziel erfüllt. Sie möchte auch reagieren können, wenn die Messdaten ausbleiben. Wählen Sie zwei Maßnahmen zur Gestaltung des Betriebs von SLO und Alerts aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "CloudWatch-Service-Level-Ziele",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "SLO und Alerts für die Bestell-API entwerfen",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
