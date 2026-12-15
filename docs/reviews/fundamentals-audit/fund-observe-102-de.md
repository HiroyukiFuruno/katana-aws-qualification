## fund-observe-102
- locale: de
- revision: 2
- correct: B
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: cae739fe1a6f65101ca53592119bc5a00eb4536ed53bfe860d32060954749bcb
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
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Die durchschnittliche CPU-Auslastung des API-Servers",
      "explanation": "Die CPU-Auslastung zeigt nicht, wie viel Zeit eine bestimmte Anfrage bei den einzelnen Aufrufzielen benötigt hat."
    },
    {
      "id": "B",
      "text": "Die Startzeit und Verarbeitungszeit jedes Aufrufs, die im Trace der Anfrage aufgezeichnet wurden",
      "explanation": "Sie können die betreffende Anfrage verfolgen und feststellen, was in den einzelnen Services langsam war."
    },
    {
      "id": "C",
      "text": "Der vom Team festgelegte Zielwert für die Antwortzeit",
      "explanation": "Ein Zielwert ist ein Qualitätsmaßstab und keine Aufzeichnung der tatsächlichen Aufrufzeit."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "Die Bestell-API ist langsam, und eine Betriebskraft untersucht, welcher Aufruf eines abhängigen Services bei einer Bestellung Zeit benötigt hat. Wählen Sie einen geeigneten Datentyp aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Grundlegende Beobachtbarkeit",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Langsame Aufrufe identifizieren",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
