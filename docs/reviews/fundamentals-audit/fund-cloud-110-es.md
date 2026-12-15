## fund-cloud-110
- locale: es
- revision: 3
- correct: A
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 8882200e49277271c1e26b03e01e24826d57783c3039d98e7b45488999337579
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Si el sitio de pedidos deja de estar disponible, ¿qué usuarios y operaciones de negocio se verán afectados, en qué medida y cuántos minutos u horas de indisponibilidad se pueden tolerar?",
      "explanation": "El impacto en el negocio y el tiempo de indisponibilidad aceptable se convierten en requisitos de continuidad."
    },
    {
      "id": "B",
      "text": "Independientemente del objetivo, ¿se debe maximizar la cantidad de recursos informáticos?",
      "explanation": "La cantidad de recursos por sí sola no permite determinar la capacidad de procesamiento necesaria ni el alcance de un fallo."
    },
    {
      "id": "C",
      "text": "Como se utiliza la nube, ¿no es necesario confirmar el impacto de una interrupción en el negocio ni el tiempo de indisponibilidad aceptable?",
      "explanation": "Incluso en la nube, es necesario confirmar el impacto en el negocio y el tiempo de indisponibilidad aceptable."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "El equipo de operaciones está revisando la arquitectura del sistema para prepararse en caso de que el sitio de pedidos quede fuera de servicio. Antes de comparar las opciones, seleccione una pregunta que deba hacerse al área de negocio.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Pilar de fiabilidad",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Evaluación de la disponibilidad",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
