## fund-observe-102
- locale: it
- revision: 2
- correct: B
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 56c0871bae5ef0c459a401bfdb01539bc33ddd1223c2ff88a020857238e9dff9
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "L'utilizzo medio della CPU del server API",
      "explanation": "L'utilizzo della CPU non mostra il tempo impiegato da ciascuna destinazione di chiamata per una richiesta specifica."
    },
    {
      "id": "B",
      "text": "L'ora di inizio e il tempo di elaborazione di ogni chiamata registrati nella traccia della richiesta",
      "explanation": "Puoi seguire la richiesta interessata e determinare cosa era lento in ciascun servizio."
    },
    {
      "id": "C",
      "text": "Il valore obiettivo del tempo di risposta stabilito dal team",
      "explanation": "Un valore obiettivo è uno standard di qualità, non una registrazione del tempo effettivo della chiamata."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "L'API degli ordini è lenta e un operatore analizza quale chiamata a un servizio dipendente ha richiesto tempo per un ordine. Seleziona un tipo di dati appropriato.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Osservabilità di base",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Identificare le chiamate lente",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
