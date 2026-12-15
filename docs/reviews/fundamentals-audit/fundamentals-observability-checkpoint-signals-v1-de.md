## fundamentals.observability.checkpoint.signals.v1
- locale: de
- revision: 2
- correct: B
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 7c5dfc5e31703e8938f6519d1b909fc4b50f5ee31025760823c6faa8134a5c76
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Anomalien erkennen und eine einzelne Anfrage verfolgen",
  "prompt": "Eine für den Betrieb der Bestell-API zuständige Person untersucht bei einer langsamen Anfrage, ob der Lagerbestandsservice oder der Zahlungsservice mehr Zeit benötigt hat. Wählen Sie die am besten geeigneten Daten aus.",
  "choices": [
    {
      "id": "A",
      "text": "Die durchschnittliche Antwortzeit der Bestell-API über eine Stunde",
      "explanation": "Ein aggregierter Wert zeigt nicht, wie viel Zeit die einzelnen Services für eine bestimmte Anfrage benötigt haben."
    },
    {
      "id": "B",
      "text": "Der Trace der betreffenden Anfrage und die für jeden Aufruf benötigte Zeit",
      "explanation": "Ein Trace zeichnet die Zeit für jeden Verarbeitungsschritt entlang des Pfads einer Anfrage auf."
    },
    {
      "id": "C",
      "text": "Eine Logzeile vom Start der Bestell-API",
      "explanation": "Ein Startprotokoll zeigt nicht die Verarbeitungszeit der betreffenden Anfrage."
    },
    {
      "id": "D",
      "text": "Der Name des SLO der Bestell-API",
      "explanation": "Anhand des SLO-Namens allein lassen sich einzelne Aufrufe nicht überprüfen."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: Grundlegende Beobachtbarkeit",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "Ein Trace zeichnet die Zeit für jeden Verarbeitungsschritt entlang des Pfads einer Anfrage auf.",
    "concept": "Metriken verwenden, um den Umfang einer Anomalie einzugrenzen."
  }
}
```
