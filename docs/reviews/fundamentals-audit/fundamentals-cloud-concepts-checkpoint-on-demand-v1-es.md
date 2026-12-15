## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: es
- revision: 3
- correct: A
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 2cb0eb0854ae73cf33b76cea7543905ad851541e91fe39c0b86a4a73036c8d80
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "El responsable de operaciones del sistema contable ejecuta cada día el mismo número de instancias EC2 bajo demanda para cubrir el pico de fin de mes. En condiciones normales el volumen de procesamiento de pedidos es bajo, pero a fin de mes se necesita capacidad suficiente para el pico. Elija una forma de reducir los costes según el tiempo de ejecución sin interrumpir la agregación.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Medir el volumen normal y el de fin de mes, ejecutar solo las instancias necesarias en condiciones normales y aumentar el número antes de la agregación de fin de mes.",
      "explanation": "Ajustar la capacidad según el volumen de cada periodo permite asegurar las instancias necesarias a fin de mes y reducir la ejecución innecesaria en condiciones normales."
    },
    {
      "id": "B",
      "text": "Mantener también en condiciones normales el número de instancias necesario a fin de mes.",
      "explanation": "Al ejecutar el mismo número que en el pico durante las condiciones normales, se siguen pagando instancias innecesarias."
    },
    {
      "id": "C",
      "text": "Sin medir el volumen, cambiar todas las instancias EC2 a tipos de instancia más grandes.",
      "explanation": "Cambiar únicamente a tipos más grandes no permite evaluar el número de instancias ni el coste necesarios en condiciones normales y a fin de mes."
    },
    {
      "id": "D",
      "text": "Mantener el mismo número de instancias que en el pico y suponer que el coste de las instancias disminuye cuando baja el uso de CPU.",
      "explanation": "El coste de uso de una instancia EC2 bajo demanda no disminuye solo porque el uso de CPU sea bajo."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Seis ventajas de la computación en la nube",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Proporcionar cuando sea necesario y reevaluar la cantidad requerida",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
