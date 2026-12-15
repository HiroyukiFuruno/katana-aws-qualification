## fund-observe-104
- locale: pt
- revision: 2
- correct: D
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: c17ddcf2695de1bf219fd1150f8b85216dbe10e0e404ba76e772fd466eea9245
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "A latência permite saber quanto tempo o processamento levou.",
      "explanation": "Essa é uma métrica que captura o tempo de espera dos usuários."
    },
    {
      "id": "B",
      "text": "Em relação aos erros, examine o número de operações com falha e a taxa de falhas.",
      "explanation": "Tanto o número de falhas quanto a taxa de falhas são métricas para observar erros."
    },
    {
      "id": "C",
      "text": "Em relação ao tráfego, examine o volume de solicitações recebidas durante determinado período.",
      "explanation": "Isso permite entender a carga aplicada ao serviço."
    },
    {
      "id": "D",
      "text": "Saturação é a proporção de solicitações HTTP bem-sucedidas.",
      "explanation": "A saturação indica quão próximo o CPU ou a capacidade de processamento está do limite. A taxa de sucesso é calculada separadamente."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "A equipe de operações da API de pedidos escolheu latência, erros, tráfego e saturação como itens de monitoramento. Selecione uma descrição incorreta das respectivas funções.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: definições de estatísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "O papel das quatro perspectivas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
