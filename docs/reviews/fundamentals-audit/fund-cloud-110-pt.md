## fund-cloud-110
- locale: pt
- revision: 3
- correct: A
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: c3ee9ca5ef0de58ac788ece3a5f748f8695015bd50f9c8fccd10ca87ed1fb39b
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Se o site de pedidos ficar indisponível, quais usuários e operações de negócio serão afetados, em que medida e por quantos minutos ou horas a indisponibilidade poderá ser tolerada?",
      "explanation": "O impacto nos negócios e o tempo de indisponibilidade aceitável tornam-se requisitos de continuidade."
    },
    {
      "id": "B",
      "text": "Independentemente do objetivo, deve-se maximizar a quantidade de recursos computacionais?",
      "explanation": "A quantidade de recursos, por si só, não permite determinar a capacidade de processamento necessária nem o escopo de uma falha."
    },
    {
      "id": "C",
      "text": "Como a nuvem é utilizada, não é necessário confirmar o impacto da indisponibilidade nos negócios nem o tempo de indisponibilidade aceitável?",
      "explanation": "Mesmo na nuvem, é necessário confirmar o impacto nos negócios e o tempo de indisponibilidade aceitável."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "A equipe de operações está revisando a arquitetura do sistema para se preparar caso o site de pedidos fique indisponível. Antes de comparar as opções, selecione uma pergunta que deve ser feita à área de negócios.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Pilar de confiabilidade",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Avaliação da disponibilidade",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
