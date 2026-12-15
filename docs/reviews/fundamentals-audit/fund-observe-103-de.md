## fund-observe-103
- locale: de
- revision: 2
- correct: C
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: dd679d1632f39433525ed908248ec6505dd2f1d46f3b6564ff7944f250e3d2fa
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Anhand der ersten gefundenen Logzeile die Ursache aller Fehler bestimmen.",
      "explanation": "Ein einzelner Datensatz zeigt weder den Umfang des Problems noch andere mögliche Ursachen."
    },
    {
      "id": "B",
      "text": "Aus einem Trace die Gesamtzahl der Anfragen für den ganzen Tag schätzen und die Untersuchung beenden.",
      "explanation": "Ein Trace gibt nicht die Gesamtzahl der Anfragen an."
    },
    {
      "id": "C",
      "text": "Die Fehlerquote nach Stunden betrachten und anschließend die Logs und Traces aus diesem Zeitraum abgleichen.",
      "explanation": "Grenzen Sie den Umfang mithilfe von Metriken ein und untersuchen Sie anschließend die Ursache anhand einzelner Daten aus demselben Zeitraum."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "In der Bestell-API treten sporadisch Fehler auf. Wählen Sie ein geeignetes Vorgehen aus, um den Zeitraum der Anomalie einzugrenzen und die fehlgeschlagenen Anfragen nachzuverfolgen.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Grundlegende Beobachtbarkeit",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Von anomalen Zeitpunkten zu Logs und Traces",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
