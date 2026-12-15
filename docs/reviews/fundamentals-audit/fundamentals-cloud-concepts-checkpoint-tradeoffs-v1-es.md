## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: b141e8ed4a20fda73ee43e53142e99cd089779ea49fbbfe838f4bdea1899590c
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "El equipo de operaciones de agregación de pedidos continúa la agregación normal cada día y se prepara para que el volumen aumente durante una hora a fin de mes. Debe continuar la agregación normal aunque una zona de disponibilidad (AZ) se detenga. Elija dos aspectos que debería comparar primero para equilibrar coste y continuidad.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Comparar una propuesta que aumente temporalmente la capacidad de cómputo durante las horas de mayor carga de fin de mes.",
      "explanation": "Aumentar la capacidad según el volumen y el horario de incremento evita ejecutar capacidad sobrante durante las condiciones normales."
    },
    {
      "id": "B",
      "text": "Comparar el coste de distribuir en varias AZ con la posibilidad de procesar el volumen normal después de que una AZ se detenga.",
      "explanation": "Incluso con varias AZ, hay que comprobar si la capacidad de las AZ restantes permite continuar la agregación normal."
    },
    {
      "id": "C",
      "text": "Ignorar el requisito de disponibilidad y elegir la AZ única más barata.",
      "explanation": "Si se ignora el requisito por centrarse solo en el coste, no se cumple la continuidad necesaria."
    },
    {
      "id": "D",
      "text": "Fijar la capacidad máxima sin importar cuándo ocurre la carga alta.",
      "explanation": "Fijar la capacidad en el pico no permite evaluar el equilibrio entre carga y coste."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Comparar por separado la carga, los fallos y los costos",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
