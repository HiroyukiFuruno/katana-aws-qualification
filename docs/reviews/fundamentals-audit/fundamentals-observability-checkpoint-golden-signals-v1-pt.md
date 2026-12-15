## fundamentals.observability.checkpoint.golden-signals.v1
- locale: pt
- revision: 3
- correct: D,A
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 137d9fd78fe46ed54713beb8259ffa3ec9311ebceacea2d138f3ec5964a3a9b5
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Observar tempo de resposta, erros, carga e capacidade",
  "prompt": "Os usuários da API de pedidos estão esperando mais tempo, e as filas de processamento do servidor também estão aumentando. Escolha dois aspectos que o operador deve observar ao investigar o tempo de resposta e a capacidade de processamento disponível.",
  "choices": [
    {
      "id": "A",
      "text": "Saturação",
      "explanation": "O aumento da fila pode indicar que a capacidade de processamento está próxima do limite."
    },
    {
      "id": "B",
      "text": "Volume de tráfego",
      "explanation": "Isso mostra o volume de solicitações, mas a quantidade de capacidade de processamento disponível deve ser investigada separadamente."
    },
    {
      "id": "C",
      "text": "Taxa de erros",
      "explanation": "A proporção de falhas no processamento e o tempo até uma resposta são métricas diferentes."
    },
    {
      "id": "D",
      "text": "Tempo de resposta",
      "explanation": "Mede o tempo que os usuários esperaram por uma resposta."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: definições de estatísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "O aumento da fila pode indicar que a capacidade de processamento está próxima do limite. É possível medir o tempo que os usuários esperaram por uma resposta.",
    "concept": "Meça o impacto sobre os usuários com o tempo de resposta e os erros."
  }
}
```
