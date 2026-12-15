## fund-observe-108
- locale: pt
- revision: 2
- correct: B
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 083333f017fde9f975841fc1e4f887af782487de6822259c3e932501d29a9193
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Investigar se nenhuma solicitação de pedido chegou ou se o processo de medição parou",
      "explanation": "Qualquer uma das situações pode impedir a obtenção de métricas."
    },
    {
      "id": "B",
      "text": "Considerar normal o período em que não é possível obter métricas e não verificar a causa",
      "explanation": "Se a medição tiver parado, o problema passará despercebido."
    },
    {
      "id": "C",
      "text": "Verificar o número de solicitações agregado por outro caminho e o estado operacional do processo de medição",
      "explanation": "Separar os caminhos de observação permite distinguir entre um estado sem solicitações e um estado em que a medição parou."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "A pessoa responsável por monitorar a taxa de sucesso da API de pedidos percebeu que não é possível obter métricas durante um determinado período. Escolha uma forma incorreta de tratar esse período.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: objetivos de nível de serviço (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Períodos em que não é possível obter métricas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
