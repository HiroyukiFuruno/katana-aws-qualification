## fund-cloud-112
- locale: pt
- revision: 4
- correct: B,C
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: acbc3deba45f5cd4915c87906ea0e1652d6d6b0c52a6d617cb46a557068bbd3a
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
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Avalie separadamente o aumento de capacidade para o pico de pedidos e as medidas de disponibilidade em caso de interrupção da AZ-a.",
      "explanation": "Atender ao pico e limitar o impacto de uma falha têm objetivos diferentes."
    },
    {
      "id": "B",
      "text": "Aumentar a capacidade de computação em uma única AZ, a AZ-a, é suficiente para continuar recebendo pedidos quando essa AZ parar.",
      "explanation": "Mais recursos na mesma AZ não deixam capacidade disponível durante uma interrupção daquela AZ."
    },
    {
      "id": "C",
      "text": "Distribuir os recursos em várias AZs elimina a necessidade de avaliar o custo e o esforço operacional adicionais.",
      "explanation": "É preciso comparar os recursos adicionais, o esforço de operação e os custos de usar várias AZs."
    },
    {
      "id": "D",
      "text": "Para cada configuração, avalie o risco de falta de capacidade e em quais condições os pedidos continuarão sendo aceitos se a AZ-a parar.",
      "explanation": "Separar o pico de demanda da interrupção da AZ ajuda a comparar até que ponto cada configuração mantém o serviço de pedidos."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "A equipe de operações analisa uma configuração para receber um volume elevado de pedidos durante uma promoção e continuar aceitando pedidos mesmo se a AZ-a parar. Quais duas afirmações estão incorretas em relação a esse requisito?",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Pilar de Confiabilidade",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Distinção entre carga e falhas",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
