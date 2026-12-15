## fundamentals.observability.checkpoint.objectives.v1
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 88bc7b363df5fd7c6eec33a4a2bb1d4ad3aa639ccf7eb683dccf436a49575613
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Definir métricas e objetivos de qualidade",
  "prompt": "A equipe de operações da API de pedidos usa o CloudWatch para determinar se cada solicitação foi bem-sucedida e define um SLO com meta de taxa de sucesso de pelo menos 99,9%. Selecione dois itens necessários para determinar a taxa de sucesso e se a meta foi atingida.",
  "choices": [
    {
      "id": "A",
      "text": "As operações incluídas na agregação e quais respostas contam como bem-sucedidas",
      "explanation": "Com o escopo e os critérios de sucesso definidos, outros membros da equipe também podem calcular a taxa de sucesso da mesma forma."
    },
    {
      "id": "B",
      "text": "O valor-alvo de 99,9% e o período de agregação para contar as solicitações incluídas no escopo.",
      "explanation": "Em um SLO por solicitação, verifique de qual período agregar as solicitações e qual valor-alvo a porcentagem resultante deve atingir."
    },
    {
      "id": "C",
      "text": "Somente o nome do SLO a ser exibido",
      "explanation": "Definir um nome não determina como a qualidade será medida nem as condições para atingir a meta."
    },
    {
      "id": "D",
      "text": "Somente o destino das notificações de alerta",
      "explanation": "O destino das notificações não é uma condição necessária para calcular o atingimento da meta."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: objetivos de nível de serviço (SLOs)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "Com o escopo e os critérios de sucesso definidos, outros membros da equipe também podem calcular a taxa de sucesso da mesma forma. Para avaliar a meta, são necessários tanto a porcentagem quanto o período em que as solicitações incluídas no escopo são agregadas.",
    "concept": "Um SLI é o valor medido, enquanto um SLO é a meta que se deseja atingir para esse valor."
  }
}
```
