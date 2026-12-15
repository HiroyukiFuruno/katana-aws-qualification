## fund-observe-103
- locale: pt
- revision: 2
- correct: C
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 97c027e1d8e22081952c192f4b05e6f18f2cb5456e8f3a97bd87448a3835b2c9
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
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Determinar a causa de todas as falhas com base apenas na primeira linha de log encontrada.",
      "explanation": "Um único registro não revela o escopo do problema nem outras possíveis causas."
    },
    {
      "id": "B",
      "text": "Estimar o número total de solicitações do dia inteiro a partir de um trace e encerrar a investigação.",
      "explanation": "Um trace não indica o número total de solicitações."
    },
    {
      "id": "C",
      "text": "Ver a taxa de erros por hora e, em seguida, correlacionar os logs e traces desse período.",
      "explanation": "Use métricas para delimitar o escopo e, depois, investigue a causa usando dados individuais do mesmo período."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "Estão ocorrendo erros intermitentes na API de pedidos. Selecione um procedimento adequado para delimitar o período da anomalia e rastrear as solicitações que falharam.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: observabilidade básica",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "Dos horários anômalos aos logs e traces",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
