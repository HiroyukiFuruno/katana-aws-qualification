## fundamentals.observability.checkpoint.improvement.v1
- locale: de
- revision: 2
- correct: C
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: 45fd9ff8c7d99277588167418f1a2fa633e4f79207c8ef461fe50b0b3c24a44f
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Ursachenhypothesen aufstellen und die Wirksamkeit von Maßnahmen messen",
  "prompt": "Nachdem ein Betriebsmitarbeiter die Bestell-API in der Produktion bereitgestellt hat, verlängert sich die Antwortzeit. Wählen Sie die geeignetste Methode aus, um festzustellen, ob diese Bereitstellung die Ursache war.",
  "choices": [
    {
      "id": "A",
      "text": "Die Ursache bestätigen, sobald die Antwort unmittelbar nach der Bereitstellung langsamer wird",
      "explanation": "Auch das Anfragevolumen oder der Zustand von Abhängigkeiten kann sich im selben Zeitraum geändert haben."
    },
    {
      "id": "B",
      "text": "Die Latenzmetrik entfernen und das Überwachungsdashboard wieder in den Normalzustand versetzen",
      "explanation": "Eine Änderung der Anzeige verkürzt die Wartezeit der Benutzer nicht."
    },
    {
      "id": "C",
      "text": "Vorher und nachher bei gleicher Last und gleichen Aggregationsbedingungen vergleichen und zusätzlich Logs und Traces prüfen",
      "explanation": "Durch einheitliche Vergleichsbedingungen lässt sich die Auswirkung der Änderung von anderen Faktoren abgrenzen."
    },
    {
      "id": "D",
      "text": "Das Ziel für die Antwortzeit anhand nur einer Metrik ändern",
      "explanation": "Wenn das Ziel geändert wird, bevor untersucht wurde, wie lange dieser Zustand anhält, lässt sich die Ursache nicht feststellen."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Durch einheitliche Vergleichsbedingungen lässt sich die Auswirkung der Änderung von anderen Faktoren abgrenzen.",
    "concept": "Hypothesen werden in einem eingegrenzten Umfang überprüft."
  }
}
```
