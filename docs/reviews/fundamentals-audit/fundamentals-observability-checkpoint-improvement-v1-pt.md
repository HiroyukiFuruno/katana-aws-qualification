## fundamentals.observability.checkpoint.improvement.v1
- locale: pt
- revision: 2
- correct: C
- asset SHA: f040affd795c75007d5af2558c490029f178cd58aa9d6e55c3165c2dbe279ba7
- question SHA: 18e6a7230727d14709c6482e3ca9492a3b022d91692ae47d01cbce177fd03cb8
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Formular hipóteses sobre as causas e medir a eficácia das medidas",
  "prompt": "Depois que um profissional de operações implanta a API de pedidos em produção, o tempo de resposta aumenta. Selecione o método mais apropriado para verificar se essa implantação foi a causa.",
  "choices": [
    {
      "id": "A",
      "text": "Confirmar a causa assim que a resposta ficar mais lenta logo após a implantação",
      "explanation": "O volume de solicitações ou o estado das dependências também pode ter mudado no mesmo período."
    },
    {
      "id": "B",
      "text": "Remover a métrica de latência e restaurar o painel de monitoramento ao normal",
      "explanation": "Alterar a exibição não reduz o tempo de espera do usuário."
    },
    {
      "id": "C",
      "text": "Comparar o antes e o depois da alteração com a carga e as condições de agregação iguais e também verificar os logs e os traces",
      "explanation": "Manter as condições de comparação iguais ajuda a separar o impacto da alteração de outros fatores."
    },
    {
      "id": "D",
      "text": "Alterar o objetivo do tempo de resposta com base em uma única métrica",
      "explanation": "Alterar o objetivo antes de investigar por quanto tempo o estado persistirá não permite descobrir a causa."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: traces",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Manter as condições de comparação iguais ajuda a separar o impacto da alteração de outros fatores.",
    "concept": "As hipóteses devem ser testadas dentro de um escopo restrito."
  }
}
```
