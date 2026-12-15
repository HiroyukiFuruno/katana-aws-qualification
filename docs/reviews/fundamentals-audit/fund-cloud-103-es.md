## fund-cloud-103
- locale: es
- revision: 3
- correct: A,B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 2286da5716a5c44bb439850659c7813d35f8191f0053288b84b28679b63862f2
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Medir el uso normal y comenzar con una configuración que pueda ampliarse hasta la capacidad necesaria antes de fin de mes.",
      "explanation": "Se determina mediante mediciones la capacidad necesaria normalmente y se aumenta el número de instancias para prepararse para fin de mes."
    },
    {
      "id": "B",
      "text": "Reducir los recursos de cómputo que se aumentaron después de terminar la agregación.",
      "explanation": "Esto reduce la ejecución innecesaria cuando la carga es baja."
    },
    {
      "id": "C",
      "text": "Ejecutar siempre todos los recursos a su cantidad máxima.",
      "explanation": "Mantener siempre la cantidad máxima no refleja las variaciones de carga en el coste."
    },
    {
      "id": "D",
      "text": "No comprobar las condiciones ni los límites del ajuste automático.",
      "explanation": "Incluso la automatización requiere comprobar sus condiciones y límites."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "El equipo de operaciones del sistema de pedidos revisa los recursos de cómputo de agregación porque el volumen de procesamiento aumenta solo a fin de mes. Elija dos formas de asegurar la capacidad de fin de mes sin ejecutar recursos de cómputo sobrantes en condiciones normales.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Carga que aumenta únicamente a final de mes",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
