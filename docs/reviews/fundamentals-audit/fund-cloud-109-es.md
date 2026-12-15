## fund-cloud-109
- locale: es
- revision: 3
- correct: C,D
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 1c43e7a18eb75cd72f85a2d219ddf96f816e2e86da14a7a7d055f463c13d6aca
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Verificar si, después de que AZ-a deje de funcionar, las comunicaciones pueden cambiarse al destino de procesamiento que queda en AZ-b.",
      "explanation": "No basta con dejar disponible el destino de procesamiento; se necesita una ruta de comunicación que pueda llegar al destino de procesamiento de AZ-b después de que AZ-a deje de funcionar."
    },
    {
      "id": "B",
      "text": "Incluso después de que AZ-a deje de funcionar, verificar si el destino de procesamiento restante puede llegar al almacén de datos necesario.",
      "explanation": "Si no se puede acceder al almacén de datos del que depende el procesamiento, no se puede continuar con el procesamiento."
    },
    {
      "id": "C",
      "text": "Como el procesamiento se dividió entre dos AZ, no es necesario verificar la capacidad de procesamiento de los recursos que quedan en AZ-b.",
      "explanation": "Aunque queden recursos en AZ-b, es necesario verificar que puedan gestionar el volumen de procesamiento requerido."
    },
    {
      "id": "D",
      "text": "Como el procesamiento se dividió entre varias AZ, la replicación de datos a otra Region también se ha completado.",
      "explanation": "Implementar recursos en varias AZ no significa que se haya completado la replicación de datos a otra Region."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "El equipo de operaciones verifica si el servicio puede continuar después de distribuir el procesamiento de pedidos entre AZ-a y AZ-b, incluso si AZ-a deja de funcionar. Seleccione dos afirmaciones incorrectas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regiones y zonas de disponibilidad",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Comprobación después de la distribución",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
