## fund-observe-110
- locale: de
- revision: 2
- correct: B,E
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: b1ff83a7c5b0dcd9c69ada97a8c201a66b2cb23e9704e460a4e6af875621b8f9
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
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Erfassen Sie den Zeitpunkt des Auftretens, die Zieloperation, die Auswirkungen auf Benutzer und die unmittelbar zuvor vorgenommenen Änderungen.",
      "explanation": "Später können Sie Protokolle und Metriken unter denselben Bedingungen prüfen."
    },
    {
      "id": "B",
      "text": "Legen Sie eine einzelne Metrik als Ursache fest, sobald sie sich gleichzeitig verändert.",
      "explanation": "Eine gleichzeitige Veränderung allein zeigt nicht den Zusammenhang zwischen Ursache und Wirkung."
    },
    {
      "id": "C",
      "text": "Leiten Sie aus den Beobachtungsdaten und der Systemkonfiguration mögliche Ursachen ab.",
      "explanation": "So lassen sich mögliche Ursachen mit den als Nächstes zu prüfenden Daten verknüpfen."
    },
    {
      "id": "D",
      "text": "Überlegen Sie, was aufgezeichnet würde, wenn jede mögliche Ursache zuträfe, und vergleichen Sie dies mit Protokollen und Traces.",
      "explanation": "Mögliche Ursachen können anhand von Belegen verglichen werden."
    },
    {
      "id": "E",
      "text": "Schließen Sie Ergebnisse aus, die nicht zur ersten Einschätzung passen, und überprüfen Sie die möglichen Ursachen nicht erneut.",
      "explanation": "Ergebnisse, die nicht zur Einschätzung passen, liefern ebenfalls Material zur Anpassung der Hypothese."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "In der Bestell-API treten sporadisch Zeitüberschreitungen auf. Wählen Sie bei der Untersuchung der Störungsursache zwei falsche Maßnahmen aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: Traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Eine Störungshypothese überprüfen",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
