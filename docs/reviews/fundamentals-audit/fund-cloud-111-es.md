## fund-cloud-111
- locale: es
- revision: 4
- correct: A,B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 233b214de08cfe692050d1e3e586cead7f8ac0bba9fc6ccb3269876b88cf33db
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
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "En la opción A, las tres instancias de AZ A dejan de poder procesar.",
      "explanation": "Las tres están colocadas en AZ A, que se detuvo."
    },
    {
      "id": "B",
      "text": "En la opción B queda una instancia en AZ B. Hay que comprobar si esa instancia restante puede gestionar el volumen de pedidos necesario.",
      "explanation": "El número de instancias restantes por sí solo no permite saber si se alcanza la capacidad necesaria para recibir pedidos."
    },
    {
      "id": "C",
      "text": "La opción A tiene más instancias, por lo que al menos una permanece.",
      "explanation": "Si se detiene la misma AZ, las tres instancias resultan afectadas."
    },
    {
      "id": "D",
      "text": "Como queda una instancia en la opción B, no es necesario comprobar el volumen de procesamiento necesario.",
      "explanation": "Que quede una instancia no garantiza la capacidad de procesamiento."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "El responsable de operaciones de recepción de pedidos coloca EC2 de igual rendimiento que realizan el mismo procesamiento: en la opción A, tres en AZ A; en la opción B, una en AZ A y una en AZ B. AZ A se detiene y AZ B funciona. Elija dos afirmaciones correctas sobre los recursos de cómputo que quedan inmediatamente y las comprobaciones necesarias para continuar recibiendo pedidos.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Comparación del número de instancias y la distribución",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
