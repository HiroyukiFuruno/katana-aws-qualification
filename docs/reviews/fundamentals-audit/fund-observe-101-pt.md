## fund-observe-101
- locale: pt
- revision: 3
- correct: A
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 8a2e92f954a7f4094c90aca9f236d85615357eb387ce53d163c964a44fbe921a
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "O número de solicitações por minuto durante o horário do meio-dia.",
      "explanation": "Medir a mesma operação no mesmo intervalo de agregação permite comparar a tendência do volume de entrada."
    },
    {
      "id": "B",
      "text": "A ordem dos serviços pelos quais uma solicitação de pedido passou.",
      "explanation": "Um trace pode mostrar o caminho de processamento, mas isso não é uma agregação da tendência do volume de entrada."
    },
    {
      "id": "C",
      "text": "A mensagem de exceção gerada por uma solicitação.",
      "explanation": "Os logs permitem investigar uma falha específica, mas não mostram o volume de entrada de todas as solicitações."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "O responsável pela operação de uma API de pedidos compara como mudou o número de solicitações que chegaram à API entre o horário do meio-dia de ontem e o de hoje, usando o mesmo intervalo de tempo. Escolha uma métrica para exibir no gráfico.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Uso de métricas do Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "Comparar o volume de solicitações",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
