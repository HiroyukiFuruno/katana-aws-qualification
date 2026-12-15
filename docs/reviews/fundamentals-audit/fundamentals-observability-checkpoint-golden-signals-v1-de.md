## fundamentals.observability.checkpoint.golden-signals.v1
- locale: de
- revision: 3
- correct: D,A
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 5c8d3419e34379587b4f6ae2e841ee1626c000f77fa44c9c486642d163b98c75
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Antwortzeit, Fehler, Last und Kapazität beobachten",
  "prompt": "Die Benutzer der Bestell-API müssen länger warten, und auch die Verarbeitungswarteschlangen des Servers werden länger. Wählen Sie zwei Aspekte aus, die beim Untersuchen der Antwortzeit und der verfügbaren Verarbeitungskapazität betrachtet werden sollten.",
  "choices": [
    {
      "id": "A",
      "text": "Sättigungsgrad",
      "explanation": "Eine länger werdende Warteschlange kann darauf hindeuten, dass sich die Verarbeitungskapazität ihrem Limit nähert."
    },
    {
      "id": "B",
      "text": "Verkehrsvolumen",
      "explanation": "Dies zeigt das Anfragevolumen, aber wie viel Verarbeitungskapazität noch verfügbar ist, muss separat untersucht werden."
    },
    {
      "id": "C",
      "text": "Fehlerrate",
      "explanation": "Der Anteil fehlgeschlagener Verarbeitungen und die Zeit bis zu einer Antwort sind unterschiedliche Metriken."
    },
    {
      "id": "D",
      "text": "Antwortzeit",
      "explanation": "Damit lässt sich messen, wie lange die Benutzer auf eine Antwort gewartet haben."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: Definitionen von Statistiken",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "Eine länger werdende Warteschlange kann darauf hindeuten, dass sich die Verarbeitungskapazität ihrem Limit nähert. Die Wartezeit der Benutzer auf eine Antwort lässt sich messen.",
    "concept": "Die Auswirkungen auf die Benutzer mit Antwortzeit und Fehlern messen."
  }
}
```
