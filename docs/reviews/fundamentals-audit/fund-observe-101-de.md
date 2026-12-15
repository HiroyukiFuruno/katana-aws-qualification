## fund-observe-101
- locale: de
- revision: 3
- correct: A
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 2bcee083a455c3d530a67b843bb838064c38b216e346b9bafdac6e7494f6cbb9
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Die Anzahl der Anforderungen pro Minute in der Stunde ab 12 Uhr.",
      "explanation": "Wenn dieselbe Messgröße in demselben Aggregationsintervall gemessen wird, lässt sich der Verlauf des Anforderungsaufkommens vergleichen."
    },
    {
      "id": "B",
      "text": "Die Reihenfolge der Services, die eine einzelne Bestellanforderung durchlaufen hat.",
      "explanation": "Mit einem Trace lässt sich der Verarbeitungspfad prüfen, aber nicht der Verlauf des Anforderungsaufkommens aggregieren."
    },
    {
      "id": "C",
      "text": "Die bei einer einzelnen Anforderung aufgetretene Ausnahmemeldung.",
      "explanation": "In Logs lässt sich ein bestimmter Fehler untersuchen, aber nicht das Anforderungsaufkommen aller Anforderungen bestimmen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "Die für den Betrieb der Bestell-API verantwortliche Person vergleicht, wie sich die Anzahl der bei der API eingegangenen Anforderungen gestern und heute in der Stunde ab 12 Uhr verändert hat, und verwendet dabei dasselbe Zeitintervall. Wählen Sie eine Metrik aus, die im Diagramm angezeigt werden soll.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch-Metriken",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "Anforderungsaufkommen vergleichen",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
