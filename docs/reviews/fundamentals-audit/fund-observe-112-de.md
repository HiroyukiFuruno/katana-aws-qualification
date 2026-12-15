## fund-observe-112
- locale: de
- revision: 2
- correct: C,E
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: b96491d7dd903d8e12fb76bc760f2c0e67757b352265a7aa7c4ddcba50cb6b5f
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen Sie das Anfragevolumen, den Zustand der Abhängigkeiten und die Traces der betreffenden Vorgänge, um mögliche Ursachen einzugrenzen.",
      "explanation": "Der Vergleich mehrerer Daten hilft, mögliche Ursachen zu überprüfen."
    },
    {
      "id": "B",
      "text": "Vergleichen Sie für denselben API-Vorgang die Fehlerquote und die Antwortzeit vor und nach der Änderung unter gleichen Bedingungen.",
      "explanation": "So lässt sich feststellen, ob sich die Auswirkungen auf die Benutzer verbessert haben."
    },
    {
      "id": "C",
      "text": "Die CPU-Last als alleinige Ursache ansehen, nur weil CPU-Auslastung und 5xx-Fehler im selben Zeitraum zugenommen haben.",
      "explanation": "Andere Faktoren, etwa das Anfragevolumen, können beide Werte beeinflusst haben."
    },
    {
      "id": "D",
      "text": "Die Gegenmaßnahme in einem Teil der Umgebung testen und messen, ob die Änderung die Anomalien verringert.",
      "explanation": "So lässt sich die Wirksamkeit der Gegenmaßnahme untersuchen, während die Auswirkungen begrenzt bleiben."
    },
    {
      "id": "E",
      "text": "Die SLO-Erfüllungsraten vor und nach der Änderung direkt vergleichen, auch wenn sich Aggregationszeiträume oder API-Vorgänge unterscheiden.",
      "explanation": "Wenn sich Zeiträume oder Vorgänge unterscheiden, ändern sich auch die ausgewerteten Anfragen. Daher lässt sich schwer feststellen, ob die Abweichung durch die Gegenmaßnahme verursacht wurde."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "Die für die Bestell-API verantwortliche Person stellt fest, dass sowohl die Anzahl der HTTP-5xx-Fehler als auch die CPU-Auslastung gestiegen sind. Wählen Sie zwei falsche Vorgehensweisen zur Ursachenuntersuchung und zur Überprüfung der Wirksamkeit der Gegenmaßnahme aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Maßnahmen zur CPU-Last bewerten",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
