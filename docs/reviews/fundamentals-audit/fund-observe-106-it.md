## fund-observe-106
- locale: it
- revision: 2
- correct: B,E
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 7693cf8b27dd8170e9d3ee680e867a9543f4530afa56a59f9f77aa90465adf95
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concludere che non esistono richieste lente perché il tempo di risposta medio non è cambiato",
      "explanation": "Alcuni ritardi significativi potrebbero non essere visibili considerando solo la media."
    },
    {
      "id": "B",
      "text": "Confrontare i tempi di risposta p95 su periodi di aggregazione della stessa durata per la stessa operazione API",
      "explanation": "Usare le stesse condizioni di confronto consente di monitorare le variazioni delle richieste più lente."
    },
    {
      "id": "C",
      "text": "Stimare il tempo di risposta in base all’utilizzo della CPU e non misurare il tempo di risposta effettivo",
      "explanation": "Il solo utilizzo delle risorse interne non consente di determinare per quanto tempo gli utenti hanno atteso."
    },
    {
      "id": "D",
      "text": "Confrontare direttamente valori p95 relativi a operazioni o periodi di aggregazione diversi",
      "explanation": "Le differenze nelle condizioni di confronto possono sembrare differenze nei valori."
    },
    {
      "id": "E",
      "text": "Controllare anche il numero di richieste e il numero di elementi in attesa di elaborazione nello stesso periodo",
      "explanation": "Questo aiuta a determinare se il carico o la capacità di elaborazione possono essere una causa."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "Il tempo di risposta medio dell’API degli ordini è più o meno uguale a quello della scorsa settimana, ma alcuni utenti hanno segnalato lentezza. Scegli due modi per consentire al responsabile di analizzare l’impatto e la causa.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: definizioni delle statistiche",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Analisi di alcune richieste lente",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
