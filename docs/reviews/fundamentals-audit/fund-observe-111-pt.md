## fund-observe-111
- locale: pt
- revision: 3
- correct: A,D
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 1aa6a4b6271c83711a98f31e4cedf751866a1f0aa92c08ffa115ed589e4590b9
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concluir que o tempo de espera dos usuários também diminuiu apenas porque a utilização da CPU caiu.",
      "explanation": "Medir o tempo que os usuários esperaram e a taxa de erros para verificar o impacto real."
    },
    {
      "id": "B",
      "text": "Comparar os tempos de resposta e as taxas de erros antes e depois da alteração, mantendo iguais a operação-alvo, a duração do período de agregação e a carga.",
      "explanation": "Manter iguais as condições de comparação facilita a investigação do impacto da alteração."
    },
    {
      "id": "C",
      "text": "Comparar DatabaseConnectionsBorrowLatency do RDS Proxy antes e depois da alteração para verificar se o tempo necessário para o proxy obter uma conexão de banco de dados diminuiu.",
      "explanation": "Essa métrica mostra, em microssegundos, quanto tempo o RDS Proxy levou para obter uma conexão de banco de dados. O tempo de resposta da API de pedidos deve ser medido separadamente."
    },
    {
      "id": "D",
      "text": "Alterar as configurações de todos os ambientes de uma só vez com base apenas no fato de que a espera por conexões e o atraso nas respostas ocorreram simultaneamente.",
      "explanation": "A ocorrência simultânea das alterações, por si só, não permite determinar a causa. Fazer a validação em apenas alguns ambientes pode limitar o impacto."
    },
    {
      "id": "E",
      "text": "Registrar as condições da alteração, os resultados e os pontos que ainda não estão esclarecidos.",
      "explanation": "Isso permite verificar posteriormente a base da decisão e reproduzir as mesmas condições em uma investigação posterior."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "A API de pedidos se conecta ao Amazon RDS for PostgreSQL por meio do Amazon RDS Proxy. A confirmação dos pedidos ficou mais lenta, e a equipe de operações suspeita que a causa seja o tempo de espera até que o RDS Proxy disponibilize uma conexão de banco de dados. Se as configurações do pool de conexões do RDS Proxy forem alteradas apenas em alguns ambientes, selecione dois métodos incorretos para verificar o efeito.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Métricas do Amazon RDS Proxy",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Validação do pool de conexões do banco de dados",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
