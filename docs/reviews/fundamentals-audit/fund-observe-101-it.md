## fund-observe-101
- locale: it
- revision: 3
- correct: A
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 2970616cb97a6b10922a2751f1dd493df9d8770b468960402b9f18e3e4fe7a62
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Il numero di richieste al minuto nella fascia delle 12.",
      "explanation": "Misurare la stessa operazione con lo stesso intervallo di aggregazione consente di confrontare l’andamento del volume delle richieste."
    },
    {
      "id": "B",
      "text": "La sequenza dei servizi attraversati da una singola richiesta d’ordine.",
      "explanation": "Una traccia consente di esaminare il percorso di elaborazione, ma non costituisce un’aggregazione dell’andamento del volume delle richieste."
    },
    {
      "id": "C",
      "text": "Il messaggio di eccezione generato da una determinata richiesta.",
      "explanation": "I log consentono di esaminare un singolo errore, ma non mostrano il volume delle richieste ricevute."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "La persona responsabile dell’operatività dell’API degli ordini confronta come è cambiato, tra ieri e oggi nella fascia delle 12, il numero di richieste ricevute dall’API, usando lo stesso intervallo di tempo. Seleziona una metrica da visualizzare nel grafico.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Metriche di Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "Confrontare il volume delle richieste",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
