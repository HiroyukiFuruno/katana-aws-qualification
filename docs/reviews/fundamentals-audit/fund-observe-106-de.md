## fund-observe-106
- locale: de
- revision: 2
- correct: B,E
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: ae53a39b57036fa9c69a32dfe77941ca0f0ca68f93a8ee3f1ad6402255558013
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Aufgrund der unveränderten durchschnittlichen Antwortzeit schließen, dass es keine langsamen Anforderungen gibt",
      "explanation": "Einige erhebliche Verzögerungen sind möglicherweise allein anhand des Durchschnittswerts nicht sichtbar."
    },
    {
      "id": "B",
      "text": "Die p95-Antwortzeiten für dieselbe API-Operation über gleich lange Aggregationszeiträume vergleichen",
      "explanation": "Durch einheitliche Vergleichsbedingungen lassen sich Änderungen bei den langsameren Anforderungen verfolgen."
    },
    {
      "id": "C",
      "text": "Die Antwortzeit anhand der CPU-Auslastung schätzen und die tatsächliche Antwortzeit nicht messen",
      "explanation": "Anhand der internen Ressourcenauslastung allein lässt sich nicht feststellen, wie lange die Benutzer gewartet haben."
    },
    {
      "id": "D",
      "text": "p95-Werte für unterschiedliche Operationen oder Aggregationszeiträume direkt vergleichen",
      "explanation": "Unterschiede bei den Vergleichsbedingungen können wie Unterschiede bei den Werten erscheinen."
    },
    {
      "id": "E",
      "text": "Auch die Anzahl der Anforderungen und die Anzahl der auf die Verarbeitung wartenden Elemente im selben Zeitraum prüfen",
      "explanation": "So lässt sich feststellen, ob die Auslastung oder die Verarbeitungskapazität eine mögliche Ursache ist."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "Die durchschnittliche Antwortzeit der Bestell-API ist ungefähr so hoch wie letzte Woche, aber einige Benutzer haben eine langsame Verarbeitung gemeldet. Wählen Sie zwei Methoden aus, mit denen die zuständige Person die Auswirkungen und die Ursache untersucht.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: Definitionen von Statistiken",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Analyse einiger langsamer Anforderungen",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
