## fund-observe-105
- locale: de
- revision: 2
- correct: A
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 4a3691b67b94693cbc5c38b31cea32d5546e33bfc18373c7090d8e515cdd61dc
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricの分布を変えても平均だけでtail latencyを判断せず、percentile等を比較する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Den Anstieg der CPU-Auslastung als Ursache feststellen und keine anderen Metriken prüfen.",
      "explanation": "Eine Zunahme des Anfragevolumens oder ein anderer Faktor könnte beides verursacht haben."
    },
    {
      "id": "B",
      "text": "Die Anzahl der Anfragen im selben Zeitraum und die Antwortzeit nach Vorgang prüfen.",
      "explanation": "Damit lassen sich Laständerungen und die betroffenen Vorgänge überprüfen."
    },
    {
      "id": "C",
      "text": "Fehler oder Zeitüberschreitungen bei Abhängigkeiten anhand von Logs und Traces untersuchen.",
      "explanation": "Dies liefert Anhaltspunkte dafür, ob eine andere Ursache vorliegt."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-105",
  "objectiveId": "golden-signals",
  "prompt": "Während des Tages stiegen bei der Bestell-API sowohl die CPU-Auslastung als auch die Anzahl der HTTP-5xx-Fehler gleichzeitig an. Wählen Sie eine falsche erste Maßnahme zur Untersuchung der Ursache aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: Definitionen von Statistiken",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Zusammenhang zwischen CPU-Auslastung und Fehlern",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
