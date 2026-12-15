## fund-observe-102
- locale: pt
- revision: 2
- correct: B
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 60ee8c942c29420d1bdbefd8602d23381ff54c89006b51f5b9a0a4ae97cdb8f2
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "A utilização média de CPU do servidor da API",
      "explanation": "A utilização de CPU não mostra o tempo gasto em cada destino de chamada para uma solicitação específica."
    },
    {
      "id": "B",
      "text": "A hora de início e o tempo de processamento de cada chamada registrados no trace da solicitação",
      "explanation": "É possível seguir a solicitação de destino e determinar o que estava lento em cada serviço."
    },
    {
      "id": "C",
      "text": "O valor-alvo de tempo de resposta definido pela equipe",
      "explanation": "Um valor-alvo é um padrão de qualidade, não um registro do tempo real da chamada."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "A API de pedidos está lenta, e um operador investiga qual chamada de serviço dependente demorou em um pedido. Selecione um tipo de dado apropriado.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: Observabilidade básica",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Identificação de chamadas lentas",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
