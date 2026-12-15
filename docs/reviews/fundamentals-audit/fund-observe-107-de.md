## fund-observe-107
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 605400af136d04dc28bc033229b36812d61bf19e7820419e70a5cf4b7259b12d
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Der Zähler ist die Anzahl der Zielanforderungen, die innerhalb von 500 Millisekunden erfolgreich waren",
      "explanation": "Der Zähler enthält die Anzahl der Anforderungen, die die Bedingung für eine Zählung als erfolgreich erfüllen."
    },
    {
      "id": "B",
      "text": "Der Nenner ist die Gesamtzahl der Anforderungen, die die erfasste Operation erreicht haben",
      "explanation": "Der Nenner umfasst die gesamte Zielmenge einschließlich erfolgreicher und fehlgeschlagener Anforderungen."
    },
    {
      "id": "C",
      "text": "Ein Nenner ist nicht erforderlich; der Anteil lässt sich allein aus der Anzahl erfolgreicher Anforderungen berechnen",
      "explanation": "Für die Berechnung eines Anteils ist eine Gesamtzahl als Vergleichswert erforderlich."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "Das Betriebsteam der Bestell-API verwendet den Anteil der Anforderungen, die innerhalb von 500 Millisekunden erfolgreich waren, als SLI. Wählen Sie zwei richtige Elemente der Berechnungsformel aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: Service-Level-Ziele (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Erfolgsquote der Bestell-API",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
