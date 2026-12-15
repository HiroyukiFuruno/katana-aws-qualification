## fundamentals.observability.checkpoint.signals.v1
- locale: it
- revision: 2
- correct: B
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 10e27ece7fcb7f6439176a918b05438ea86eaa31c500e103634d007195874b3f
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Individuare le anomalie e tracciare una singola richiesta",
  "prompt": "La persona responsabile delle operazioni dell’API degli ordini analizza una richiesta lenta per determinare se ha richiesto più tempo il servizio di inventario o il servizio di pagamento. Scegli i dati più appropriati da utilizzare.",
  "choices": [
    {
      "id": "A",
      "text": "Il tempo medio di risposta dell’API degli ordini nell’arco di un’ora",
      "explanation": "Un valore aggregato non mostra quanto tempo ciascun servizio ha impiegato per una richiesta specifica."
    },
    {
      "id": "B",
      "text": "La traccia della richiesta interessata e il tempo impiegato da ogni chiamata",
      "explanation": "Una traccia registra il tempo di ogni fase di elaborazione lungo il percorso di una richiesta."
    },
    {
      "id": "C",
      "text": "Una riga di log relativa all’avvio dell’API degli ordini",
      "explanation": "Un record di avvio non mostra il tempo di elaborazione della richiesta interessata."
    },
    {
      "id": "D",
      "text": "Il nome dello SLO dell’API degli ordini",
      "explanation": "Il solo nome dello SLO non consente di esaminare le singole chiamate."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: osservabilità di base",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "Una traccia registra il tempo di ogni fase di elaborazione lungo il percorso di una richiesta.",
    "concept": "Usa le metriche per restringere l’ambito di un’anomalia."
  }
}
```
