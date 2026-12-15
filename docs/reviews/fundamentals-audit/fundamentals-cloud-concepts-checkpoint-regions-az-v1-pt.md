## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: pt
- revision: 3
- correct: C
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: e65a4b51bfb2f42229b80504f56719c2838c1c983d04553d164b31a3d6238bbb
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "A equipe que opera um site de pedidos vai rever a distribuição das instâncias EC2. Se todas as instâncias de uma zona de disponibilidade (AZ) pararem, deve restar uma instância capaz de processar pedidos em outro local. Qual configuração coloca uma instância EC2 fora do alcance de uma falha nessa AZ?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Coloque em outra AZ da mesma região uma instância EC2 capaz de executar o mesmo processamento.",
      "explanation": "Separar os recursos em AZs diferentes evita perder todas as instâncias de processamento se uma AZ parar. Para manter o site de pedidos funcionando, também é necessário verificar os caminhos de rede, as dependências e a capacidade restante."
    },
    {
      "id": "A",
      "text": "Adicione mais instâncias na mesma AZ.",
      "explanation": "As instâncias adicionais continuam expostas à mesma falha de AZ."
    },
    {
      "id": "B",
      "text": "Aumente a capacidade da CPU da instância atual.",
      "explanation": "Mudar a capacidade da instância não a isola de uma falha da AZ."
    },
    {
      "id": "D",
      "text": "Mantenha o EC2 no mesmo lugar e altere o nome exibido no console de gerenciamento.",
      "explanation": "Alterar o nome usado no console não muda a AZ da instância EC2."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regiões e zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Separar os domínios de falha com Regiões e AZs",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
