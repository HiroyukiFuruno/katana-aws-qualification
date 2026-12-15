## fund-cloud-108
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 353eae21d47e90e3d3802365e6256502814b79b50b7424b8a5fbf1f7ba88c90b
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Ante el fallo de un servidor, el otro puede servir de respaldo.",
      "explanation": "Ante el fallo de un solo servidor, otro servidor de la misma AZ puede permanecer disponible."
    },
    {
      "id": "B",
      "text": "Ante un fallo de toda la AZ, las dos pueden verse afectadas.",
      "explanation": "Comparten el mismo alcance de fallo común de la AZ."
    },
    {
      "id": "C",
      "text": "Con dos instancias se elimina siempre el impacto de un fallo de la AZ.",
      "explanation": "Aumentar el número de instancias no elimina el alcance de fallo común de la AZ."
    },
    {
      "id": "D",
      "text": "Aumentar las AZ replica automáticamente los datos en otra región.",
      "explanation": "La distribución entre AZ y la replicación entre regiones son configuraciones distintas."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "El responsable de operaciones de un sitio de pedidos coloca dos EC2 con el mismo rol en la misma zona de disponibilidad (AZ). Elija dos afirmaciones correctas al comparar el fallo de una sola EC2 con la detención de toda la AZ.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Ámbito de fallo común",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
