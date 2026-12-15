## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 6e53c10a613034e7849fb18e14b29f3733eff6ee6286f06d493df09cad445642
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: RTO/RPOやコスト制約を変えても、単一AZ依存を避け、要件に応じて冗長化と運用コストを比較する.
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "A equipe de operações processa diariamente os dados dos pedidos e precisa lidar com um aumento de volume durante uma hora no fim do mês. O processamento normal deve continuar mesmo que uma zona de disponibilidade (AZ) pare. Quais duas opções a equipe deve analisar primeiro para comparar configurações que equilibrem custo e continuidade?",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Compare uma configuração que aumente temporariamente a capacidade de processamento no horário de pico do fim do mês.",
      "explanation": "Aumentar a capacidade apenas quando o volume cresce evita manter capacidade excedente em execução nos dias comuns."
    },
    {
      "id": "B",
      "text": "Compare o custo de usar várias AZs e verifique se a capacidade restante suporta o volume normal após a perda de uma AZ.",
      "explanation": "Mesmo com recursos em várias AZs, é necessário confirmar que a capacidade nas zonas restantes atende ao processamento normal."
    },
    {
      "id": "C",
      "text": "Ignore a exigência de disponibilidade e escolha a configuração com uma única AZ de menor custo.",
      "explanation": "Considerar apenas o custo não garante a continuidade exigida."
    },
    {
      "id": "D",
      "text": "Mantenha sempre a capacidade no máximo, independentemente do horário de pico.",
      "explanation": "Manter a capacidade no máximo não permite avaliar como a variação de carga afeta o custo."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regiões e zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Comparar separadamente carga, falhas e custos",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
