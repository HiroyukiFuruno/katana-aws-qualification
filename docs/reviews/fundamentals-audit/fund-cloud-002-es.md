## fund-cloud-002
- locale: es
- revision: 4
- correct: B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: ab7d5c86c1a8482a0213921036e1c94b431077c178cacf136097fa8efc772e19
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Una AZ es un lugar independiente dentro de una región y puede utilizarse para separar el impacto de un fallo.",
      "explanation": "Incluso dentro de la misma región, separar las AZ permite aislar el impacto del fallo de una sola AZ."
    },
    {
      "id": "B",
      "text": "Una AZ es una unidad geográfica que agrupa varias regiones.",
      "explanation": "Una AZ pertenece a una sola región."
    },
    {
      "id": "C",
      "text": "Una región es una unidad geográfica donde se colocan los recursos de AWS.",
      "explanation": "El diseñador elige una región según los requisitos geográficos y después considera la distribución en sus AZ."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "Un diseñador que evalúa la distribución de EC2 confirma la relación entre las regiones y las zonas de disponibilidad (AZ) de AWS. Elija la afirmación incorrecta sobre esta relación.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Regiones y AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
