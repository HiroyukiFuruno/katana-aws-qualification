## fund-observe-105
- locale: it
- revision: 2
- correct: A
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 78e237203aa9c3cbb3aae0ebc311969f189a6a97ca72e68fe9f8775963b432f9
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricの分布を変えても平均だけでtail latencyを判断せず、percentile等を比較する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concludere che l’aumento dell’utilizzo della CPU sia la causa e non controllare altre metriche.",
      "explanation": "Un aumento del volume di richieste o un altro fattore potrebbe aver causato entrambi i fenomeni."
    },
    {
      "id": "B",
      "text": "Controlla il numero di richieste nello stesso periodo e la latenza per operazione.",
      "explanation": "Questo consente di verificare le variazioni del carico e le operazioni interessate."
    },
    {
      "id": "C",
      "text": "Indaga gli errori o i timeout delle dipendenze usando log e tracce.",
      "explanation": "Ciò fornisce elementi per determinare se esiste un’altra causa."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-105",
  "objectiveId": "golden-signals",
  "prompt": "Durante il giorno, nell’API degli ordini sono aumentati contemporaneamente l’utilizzo della CPU e il numero di errori HTTP 5xx. Seleziona una risposta iniziale errata per indagare la causa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: definizioni delle statistiche",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Relazione tra utilizzo della CPU ed errori",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
