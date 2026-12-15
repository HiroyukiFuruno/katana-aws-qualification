## fund-cloud-109
- locale: pt
- revision: 3
- correct: C,D
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 2fb5f00e3135298267eb783a3665a0d7ca52369b64fb1b134c51b69d5b8c672f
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Verificar se, após a interrupção da AZ-a, é possível mudar a comunicação para o destino de processamento restante na AZ-b.",
      "explanation": "Não basta deixar o destino de processamento em funcionamento; é necessário um caminho de comunicação que alcance o destino de processamento na AZ-b após a interrupção da AZ-a."
    },
    {
      "id": "B",
      "text": "Mesmo após a interrupção da AZ-a, verificar se o destino de processamento restante consegue alcançar o armazenamento de dados necessário.",
      "explanation": "Se o armazenamento de dados do qual o processamento depende não estiver disponível, não será possível continuar o processamento."
    },
    {
      "id": "C",
      "text": "Como o processamento foi dividido entre duas AZs, não é necessário verificar a capacidade de processamento dos recursos restantes na AZ-b.",
      "explanation": "Mesmo que restem recursos na AZ-b, é necessário verificar se eles conseguem lidar com o volume de processamento necessário."
    },
    {
      "id": "D",
      "text": "Como o processamento foi dividido entre várias AZs, a replicação de dados para outra Region também foi concluída.",
      "explanation": "A implantação de recursos em várias AZs não significa que a replicação de dados para outra Region foi concluída."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "A equipe de operações verifica se o serviço pode continuar após a interrupção da AZ-a, depois de distribuir o processamento de pedidos entre a AZ-a e a AZ-b. Selecione duas afirmações incorretas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regiões e zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Verificação após a distribuição",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
