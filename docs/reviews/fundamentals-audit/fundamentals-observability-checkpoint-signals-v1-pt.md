## fundamentals.observability.checkpoint.signals.v1
- locale: pt
- revision: 2
- correct: B
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 134d3fd9d000985cd31a468ba2e635b9da0921dadc471f18a328b29380dd02e7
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Encontrar anomalias e rastrear uma única solicitação",
  "prompt": "Uma pessoa responsável pela operação da API de pedidos investiga, em uma solicitação lenta, se o serviço de estoque ou o serviço de pagamentos levou mais tempo. Escolha os dados mais adequados para usar.",
  "choices": [
    {
      "id": "A",
      "text": "O tempo médio de resposta da API de pedidos durante uma hora",
      "explanation": "Um valor agregado não mostra quanto tempo cada serviço levou para uma solicitação específica."
    },
    {
      "id": "B",
      "text": "O rastreamento da solicitação-alvo e o tempo gasto em cada chamada",
      "explanation": "Um rastreamento registra o tempo de cada etapa de processamento ao longo do caminho de uma solicitação."
    },
    {
      "id": "C",
      "text": "Uma linha de log do momento em que a API de pedidos foi iniciada",
      "explanation": "Um registro de inicialização não mostra o tempo de processamento da solicitação-alvo."
    },
    {
      "id": "D",
      "text": "O nome do SLO da API de pedidos",
      "explanation": "Somente o nome do SLO não permite inspecionar chamadas individuais."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: observabilidade fundamental",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "Um rastreamento registra o tempo de cada etapa de processamento ao longo do caminho de uma solicitação.",
    "concept": "Use métricas para restringir o escopo de uma anomalia."
  }
}
```
