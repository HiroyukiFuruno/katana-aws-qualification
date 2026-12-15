## fund-observe-106
- locale: pt
- revision: 2
- correct: B,E
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 31d7ee6a35a06af44cda01b5148bc9bf6bb2156b4a171f5c2371e80c824abaf9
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concluir que não há solicitações lentas porque o tempo médio de resposta não mudou",
      "explanation": "Alguns atrasos significativos podem não ser visíveis apenas pela média."
    },
    {
      "id": "B",
      "text": "Comparar os tempos de resposta p95 de períodos de agregação com a mesma duração para a mesma operação de API",
      "explanation": "Manter as mesmas condições de comparação permite acompanhar as mudanças nas solicitações mais lentas."
    },
    {
      "id": "C",
      "text": "Estimar o tempo de resposta a partir da utilização da CPU e não medir o tempo de resposta real",
      "explanation": "A utilização interna de recursos, por si só, não permite identificar quanto tempo os usuários esperaram."
    },
    {
      "id": "D",
      "text": "Comparar diretamente valores p95 de operações ou períodos de agregação diferentes",
      "explanation": "As diferenças nas condições de comparação podem parecer diferenças nos valores."
    },
    {
      "id": "E",
      "text": "Verificar também o número de solicitações e o número de itens aguardando processamento no mesmo período",
      "explanation": "Isso ajuda a determinar se a carga ou a capacidade de processamento pode ser uma causa."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "O tempo médio de resposta da API de pedidos é aproximadamente o mesmo da semana passada, mas alguns usuários relataram lentidão. Escolha duas formas de investigar o impacto e a causa.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: definições de estatísticas",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "Análise de algumas solicitações lentas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
