## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: es
- revision: 3
- correct: C
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: a7b19bafbc236b3977391f5c4e5816f2d7e273e7a229e962e936609ebe6cc875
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "El responsable de operaciones de un sitio de pedidos revisa la distribución para que, aunque todas las instancias EC2 de una misma zona de disponibilidad (AZ) se detengan, queden instancias de procesamiento en otro lugar. Elija una configuración que separe las instancias EC2 del alcance de fallo de esa AZ.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Colocar en otra AZ de la misma región instancias EC2 capaces de realizar el mismo procesamiento.",
      "explanation": "Colocar el destino del procesamiento en otra AZ prepara el sistema para que el fallo de una AZ no elimine todas las instancias de procesamiento. Para mantener el sitio de pedidos, también hay que comprobar las rutas de comunicación, las dependencias y la capacidad restante."
    },
    {
      "id": "A",
      "text": "Añadir más instancias en la misma AZ.",
      "explanation": "Aunque aumente el número de instancias, permanece el mismo alcance de fallo común de la AZ."
    },
    {
      "id": "B",
      "text": "Aumentar la CPU de la misma instancia.",
      "explanation": "Cambiar la capacidad no separa las instancias del fallo de la AZ."
    },
    {
      "id": "D",
      "text": "Mantener la distribución de EC2 y cambiar el nombre que aparece en la consola de administración.",
      "explanation": "Cambiar el nombre administrativo no cambia la AZ donde están las instancias EC2."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Separar los dominios de fallo con regiones y AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
