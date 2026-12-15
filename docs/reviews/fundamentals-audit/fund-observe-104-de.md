## fund-observe-104
- locale: de
- revision: 2
- correct: D
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 13b861275180f9bcb023a147ccc40e32ba8bf53d0eb73ca12b0ae2e9f017901b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Anhand der Antwortzeit lässt sich feststellen, wie lange die Verarbeitung gedauert hat.",
      "explanation": "Diese Metrik erfasst die Wartezeit der Benutzer."
    },
    {
      "id": "B",
      "text": "Bei Fehlern untersucht man die Anzahl fehlgeschlagener Vorgänge und die Fehlerquote.",
      "explanation": "Sowohl die Anzahl der Fehler als auch die Fehlerquote sind Metriken zur Untersuchung von Fehlern."
    },
    {
      "id": "C",
      "text": "Beim Datenverkehr untersucht man die Menge der Anfragen, die während eines bestimmten Zeitraums eingegangen sind.",
      "explanation": "Damit lässt sich die vom Service getragene Last erfassen."
    },
    {
      "id": "D",
      "text": "Die Auslastungsgrenze bezeichnet den Anteil erfolgreicher HTTP-Anfragen.",
      "explanation": "Die Auslastungsgrenze zeigt, wie nahe sich die CPU- oder Verarbeitungskapazität an ihrer Grenze befindet. Die Erfolgsquote wird separat berechnet."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "Das Betriebsteam der Bestell-API hat Antwortzeit, Fehler, Datenverkehr und Auslastungsgrenze als Überwachungselemente ausgewählt. Wählen Sie eine falsche Beschreibung ihrer jeweiligen Rollen aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: Definitionen von Statistiken",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Die Rolle der vier Perspektiven",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
