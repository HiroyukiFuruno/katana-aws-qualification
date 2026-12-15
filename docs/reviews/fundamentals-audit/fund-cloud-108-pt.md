## fund-cloud-108
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 436d747e8cd1ff5d86e97eee9970ab37308c4b3f85f51f2997c6fc7d7787825a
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Se uma instância falhar, a outra poderá assumir o processamento.",
      "explanation": "Em uma falha isolada, a segunda instância na mesma AZ pode continuar funcionando."
    },
    {
      "id": "B",
      "text": "Se a AZ inteira parar, as duas instâncias poderão ser afetadas.",
      "explanation": "As duas instâncias estão expostas às falhas compartilhadas pela mesma AZ."
    },
    {
      "id": "C",
      "text": "Duas instâncias sempre eliminam o impacto de uma falha da AZ.",
      "explanation": "Aumentar a quantidade de instâncias na mesma AZ não as protege das falhas da própria zona."
    },
    {
      "id": "D",
      "text": "Adicionar uma AZ replica automaticamente os dados para outra região.",
      "explanation": "Distribuir recursos entre AZs e replicar dados entre regiões são configurações distintas."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "A equipe de operações de um site de pedidos colocou duas instâncias EC2 com a mesma função na mesma zona de disponibilidade (AZ). Quais duas afirmações comparam corretamente a falha de uma única instância com a interrupção de toda a AZ?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regiões e Zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Escopo comum de falha",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
