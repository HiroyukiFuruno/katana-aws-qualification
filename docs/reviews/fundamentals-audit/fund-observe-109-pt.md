## fund-observe-109
- locale: pt
- revision: 3
- correct: A,D
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: b12d8ff8cba1111382150a9e2787724d425ba10004d6391cf2413db72bcd209b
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
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Definir quais resultados da operação de confirmação de pedido contam como bem-sucedidos, além da meta da taxa de sucesso e do período de avaliação.",
      "explanation": "Isso esclarece o que entra no denominador e no numerador e qual período será comparado com a meta."
    },
    {
      "id": "B",
      "text": "Tratar os resultados do mês-calendário e os resultados dos 28 dias mais recentes como resultados do mesmo período.",
      "explanation": "As datas de início e fim são diferentes, portanto eles podem incluir solicitações diferentes."
    },
    {
      "id": "C",
      "text": "Configurar apenas uma notificação para o responsável e não definir um procedimento de verificação posterior.",
      "explanation": "Mesmo após receber uma notificação, o responsável não saberá o que verificar primeiro."
    },
    {
      "id": "D",
      "text": "Definir um procedimento para distinguir se não houve pedidos ou se a medição foi interrompida quando os dados não chegarem, para que ele possa ser usado após uma notificação.",
      "explanation": "A ausência de dados não permite concluir que a meta de taxa de sucesso foi atingida. Distinguir a falta de pedidos de uma falha de medição ajuda a decidir o que fazer."
    },
    {
      "id": "E",
      "text": "Não contar o total de solicitações abrangidas e decidir se a meta foi atingida usando apenas o número de solicitações bem-sucedidas.",
      "explanation": "A taxa de sucesso não pode ser calculada apenas com o número de solicitações bem-sucedidas."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "O responsável pela operação de uma API de pedidos avalia se a porcentagem de solicitações de confirmação de pedido bem-sucedidas atende à meta usando um SLO baseado em solicitações do Amazon CloudWatch Application Signals. Ele também quer conseguir agir caso os dados de medição deixem de chegar. Escolha duas ações para operar o SLO e os alertas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Objetivos de nível de serviço do Amazon CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Projetar um SLO e alertas para uma API de pedidos",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
