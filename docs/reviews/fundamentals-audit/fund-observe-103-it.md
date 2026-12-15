## fund-observe-103
- locale: it
- revision: 2
- correct: C
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: a8ffe73e5ba22cf14487c6ae880cb25b5067732673b4c4a8aedaf69b8aedd30a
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Determinare la causa di tutti gli errori basandosi esclusivamente sulla prima riga di log trovata.",
      "explanation": "Un singolo record non mostra l’ambito del problema né altre possibili cause."
    },
    {
      "id": "B",
      "text": "Stimare il numero totale di richieste dell’intera giornata a partire da una traccia e terminare l’indagine.",
      "explanation": "Una traccia non indica il numero totale di richieste."
    },
    {
      "id": "C",
      "text": "Visualizzare la percentuale di errori per ora e quindi confrontare i log e le tracce di quel periodo.",
      "explanation": "Usa le metriche per circoscrivere l’ambito, quindi indaga la causa utilizzando dati individuali dello stesso periodo."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "Nell’API degli ordini si verificano errori intermittenti. Seleziona una procedura appropriata per circoscrivere il periodo dell’anomalia e seguire le richieste non riuscite.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: osservabilità di base",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Dagli orari anomali ai log e alle tracce",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
