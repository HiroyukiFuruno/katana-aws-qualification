## fund-cloud-002
- locale: pt
- revision: 4
- correct: B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 924738a9855ac16b69cd31354d3b85ec7de8e716130ea80efa207afce4a6a922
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
- condition-change: 条件変更: Regionを変えてもAZはRegion内の独立した場所であり、単一AZ障害対策とRegion選択を分ける。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Uma AZ é um local independente dentro de uma região e permite isolar o impacto de falhas.",
      "explanation": "Mesmo dentro de uma região, usar AZs diferentes ajuda a limitar o impacto de falhas em uma única AZ."
    },
    {
      "id": "B",
      "text": "Uma AZ é uma unidade geográfica que reúne várias regiões.",
      "explanation": "Uma AZ faz parte de uma única região."
    },
    {
      "id": "C",
      "text": "Uma região é uma unidade geográfica onde os recursos da AWS podem ser implantados.",
      "explanation": "A equipe escolhe a região segundo os requisitos geográficos e depois define em quais AZs colocar os recursos."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "Ao planejar a distribuição das instâncias EC2, a equipe de arquitetura revisa a relação entre regiões e zonas de disponibilidade (AZs) da AWS. Qual afirmação sobre essa relação é incorreta?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regiões e Zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Regiões e AZs",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
