## fund-observe-110
- locale: pt
- revision: 2
- correct: B,E
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 4076e34ebb0cba15057bae255734d8d2a99f1d02c5d286b97bda29b0480f3894
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Registre o horário da ocorrência, a operação-alvo, o impacto nos usuários e as alterações feitas imediatamente antes.",
      "explanation": "Depois, você poderá verificar logs e métricas nas mesmas condições."
    },
    {
      "id": "B",
      "text": "Determine que uma única métrica é a causa assim que ela mudar simultaneamente.",
      "explanation": "Uma mudança simultânea, por si só, não mostra a relação entre causa e efeito."
    },
    {
      "id": "C",
      "text": "Formule possíveis causas a partir dos dados observados e da configuração do sistema.",
      "explanation": "Isso permite relacionar as possíveis causas aos dados que deverão ser verificados em seguida."
    },
    {
      "id": "D",
      "text": "Considere o que seria registrado se cada hipótese fosse correta e compare com logs e traces.",
      "explanation": "É possível comparar as possíveis causas usando evidências."
    },
    {
      "id": "E",
      "text": "Exclua os resultados que não correspondem à avaliação inicial e não reavalie as possíveis causas.",
      "explanation": "Os resultados que não correspondem à avaliação também servem para revisar a hipótese."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "Estão ocorrendo tempos limite intermitentes na API de pedidos. Ao investigar a causa do incidente, selecione duas ações incorretas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Testando uma hipótese de incidente",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
