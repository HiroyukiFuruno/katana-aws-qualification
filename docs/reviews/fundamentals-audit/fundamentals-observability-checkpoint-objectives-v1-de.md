## fundamentals.observability.checkpoint.objectives.v1
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 4ab8f0c563a2890bc5c78d82a293061d7f8cc83c10dd8b7266906c06631e5911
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Qualitätsmetriken und Ziele festlegen",
  "prompt": "Das Betriebsteam der Bestell-API verwendet CloudWatch, um für jede Anfrage Erfolg oder Misserfolg festzustellen, und legt ein SLO mit einem Ziel von mindestens 99,9 % Erfolgsquote fest. Wählen Sie zwei Elemente aus, die erforderlich sind, um die Erfolgsquote und die Zielerreichung zu bestimmen.",
  "choices": [
    {
      "id": "A",
      "text": "Die in die Aggregation einbezogenen Vorgänge und welche Antworten als erfolgreich zählen",
      "explanation": "Wenn der Umfang und die Erfolgskriterien festgelegt sind, können auch andere Teammitglieder die Erfolgsquote auf dieselbe Weise berechnen."
    },
    {
      "id": "B",
      "text": "Der Zielwert von 99,9 % und der Aggregationszeitraum, in dem die betreffenden Anfragen gezählt werden.",
      "explanation": "Bei einem SLO auf Anfrageebene muss geprüft werden, für welchen Zeitraum die Anfragen aggregiert werden und welchen Zielwert der daraus resultierende Prozentsatz erreichen muss."
    },
    {
      "id": "C",
      "text": "Nur der anzuzeigende Name des SLO",
      "explanation": "Die Festlegung eines Namens bestimmt weder die Messung der Qualität noch die Bedingungen für die Zielerreichung."
    },
    {
      "id": "D",
      "text": "Nur das Ziel der Alarmbenachrichtigungen",
      "explanation": "Das Benachrichtigungsziel ist keine für die Berechnung der Zielerreichung erforderliche Bedingung."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: Service-Level-Ziele (SLOs)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "Wenn der Umfang und die Erfolgskriterien festgelegt sind, können auch andere Teammitglieder die Erfolgsquote auf dieselbe Weise berechnen. Für die Bewertung des Ziels sind sowohl der Prozentsatz als auch der Zeitraum erforderlich, über den die betreffenden Anfragen aggregiert werden.",
    "concept": "Ein SLI ist der gemessene Wert, während ein SLO das für diesen Wert zu erreichende Ziel ist."
  }
}
```
