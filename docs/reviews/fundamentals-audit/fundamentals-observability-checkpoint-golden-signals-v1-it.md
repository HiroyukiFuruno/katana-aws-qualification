## fundamentals.observability.checkpoint.golden-signals.v1
- locale: it
- revision: 3
- correct: D,A
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: e92a651e6bfdb2d183819196ca06e42a8001c4d46b5d9f4ea30d756218ac28e8
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Monitorare tempo di risposta, errori, carico e capacità",
  "prompt": "Gli utenti dell’API degli ordini attendono più a lungo e anche le code di elaborazione del server stanno aumentando. Scegli due aspetti che l’operatore deve esaminare quando analizza il tempo di risposta e la capacità di elaborazione disponibile.",
  "choices": [
    {
      "id": "A",
      "text": "Saturazione",
      "explanation": "Una coda in crescita può indicare che la capacità di elaborazione si sta avvicinando al limite."
    },
    {
      "id": "B",
      "text": "Volume di traffico",
      "explanation": "Indica il volume delle richieste, ma la capacità di elaborazione ancora disponibile deve essere analizzata separatamente."
    },
    {
      "id": "C",
      "text": "Tasso di errore",
      "explanation": "La percentuale di elaborazioni non riuscite e il tempo necessario per ottenere una risposta sono metriche diverse."
    },
    {
      "id": "D",
      "text": "Tempo di risposta",
      "explanation": "Misura il tempo durante il quale gli utenti hanno atteso una risposta."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: definizioni delle statistiche",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "Una coda in crescita può indicare che la capacità di elaborazione si sta avvicinando al limite. È possibile misurare il tempo durante il quale gli utenti hanno atteso una risposta.",
    "concept": "Misura l’impatto sugli utenti con il tempo di risposta e gli errori."
  }
}
```
