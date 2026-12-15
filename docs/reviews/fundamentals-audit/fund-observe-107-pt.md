## fund-observe-107
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 622e0ba6d1f7f27f76b4ae46239c988679452df1828aac3027a33c913024f1fb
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "O numerador é o número de solicitações-alvo bem-sucedidas em até 500 milissegundos",
      "explanation": "O numerador contém o número de solicitações que atendem à condição para serem contabilizadas como bem-sucedidas."
    },
    {
      "id": "B",
      "text": "O denominador é o número total de solicitações que chegaram à operação incluída na agregação",
      "explanation": "O denominador é todo o conjunto-alvo, incluindo sucessos e falhas."
    },
    {
      "id": "C",
      "text": "O denominador é desnecessário; a proporção pode ser calculada apenas com o número de solicitações bem-sucedidas",
      "explanation": "Para calcular uma proporção, é necessário um número total para comparação."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "A equipe de operações da API de pedidos usa como SLI a proporção de solicitações que foram bem-sucedidas em até 500 milissegundos. Escolha dois elementos corretos da fórmula de cálculo.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: objetivos de nível de serviço (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Taxa de sucesso da API de pedidos",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
