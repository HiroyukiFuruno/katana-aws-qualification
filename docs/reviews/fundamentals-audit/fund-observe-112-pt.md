## fund-observe-112
- locale: pt
- revision: 2
- correct: C,E
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 679a2b48db067ffe1e499e7edd25b7e69709617625f9f5638809a0b432332757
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
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Verifique o volume de solicitações, o estado das dependências e os rastreamentos das operações relevantes para restringir as possíveis causas.",
      "explanation": "Comparar vários dados ajuda a validar as possíveis causas."
    },
    {
      "id": "B",
      "text": "Para a mesma operação de API, compare a taxa de erros e o tempo de resposta antes e depois da alteração, mantendo as condições equivalentes.",
      "explanation": "Isso permite confirmar se o impacto sobre os usuários melhorou."
    },
    {
      "id": "C",
      "text": "Considere a carga de CPU a única causa apenas porque a utilização da CPU e os erros 5xx aumentaram no mesmo período.",
      "explanation": "Outros fatores, como o volume de solicitações, podem ter afetado ambos."
    },
    {
      "id": "D",
      "text": "Teste a mitigação em parte do ambiente e meça se a alteração reduz as anomalias.",
      "explanation": "Isso permite investigar se a mitigação funcionou enquanto limita o impacto."
    },
    {
      "id": "E",
      "text": "Compare diretamente as taxas de cumprimento do SLO antes e depois da alteração, mesmo quando os períodos de agregação ou as operações de API forem diferentes.",
      "explanation": "Quando os períodos ou as operações são diferentes, as solicitações avaliadas também mudam, dificultando determinar se a diferença resultou da mitigação."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "A pessoa responsável pela API de pedidos percebeu que tanto o número de erros HTTP 5xx quanto a utilização da CPU aumentaram. Escolha duas respostas incorretas sobre investigar a causa e confirmar a eficácia da mitigação.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: rastreamentos",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Avaliação da mitigação da carga de CPU",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
