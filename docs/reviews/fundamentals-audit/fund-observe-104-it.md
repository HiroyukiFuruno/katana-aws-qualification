## fund-observe-104
- locale: it
- revision: 2
- correct: D
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: e3e68bc65ffa6c55e833fc5fc60f8b9f8b3618b7dbfb67a1acc19f768efa046f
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Dalla latenza è possibile sapere quanto tempo ha richiesto l’elaborazione.",
      "explanation": "Questa metrica rileva il tempo di attesa degli utenti."
    },
    {
      "id": "B",
      "text": "Per gli errori, esamina il numero di operazioni non riuscite e la percentuale di errori.",
      "explanation": "Sia il numero di errori sia la percentuale di errori sono metriche per osservare gli errori."
    },
    {
      "id": "C",
      "text": "Per il traffico, esamina il volume di richieste ricevute durante un determinato periodo.",
      "explanation": "Questo consente di comprendere il carico imposto al servizio."
    },
    {
      "id": "D",
      "text": "La saturazione indica la percentuale di richieste HTTP riuscite.",
      "explanation": "La saturazione indica quanto la CPU o la capacità di elaborazione siano vicine al limite. La percentuale di successo viene calcolata separatamente."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "Il team operativo dell’API degli ordini ha scelto latenza, errori, traffico e saturazione come elementi di monitoraggio. Seleziona una descrizione errata dei rispettivi ruoli.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: definizioni delle statistiche",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Il ruolo delle quattro prospettive",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
