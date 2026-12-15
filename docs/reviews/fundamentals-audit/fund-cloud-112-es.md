## fund-cloud-112
- locale: es
- revision: 4
- correct: B,C
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: fcedbdcc9ac838e6f067f142b228c4ec2a6223c5b0fb5f4123912b91f38aeaf1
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
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Considerar por separado la capacidad para la concentración de pedidos y la disponibilidad ante la detención de AZ-a.",
      "explanation": "La capacidad y el alcance del fallo son objetivos distintos."
    },
    {
      "id": "B",
      "text": "Si se aumenta la capacidad de cómputo, se podrán seguir aceptando pedidos durante la detención de AZ-a aunque todos los recursos estén en AZ-a.",
      "explanation": "Aumentar los recursos de cómputo en la misma AZ no deja recursos utilizables durante la detención de esa AZ."
    },
    {
      "id": "C",
      "text": "Si se distribuye en varias AZ, no es necesario considerar el aumento de carga operativa ni de coste.",
      "explanation": "También hay que comparar los recursos, la carga operativa y el coste adicionales de distribuir en varias AZ."
    },
    {
      "id": "D",
      "text": "Comprobar, para cada configuración, el riesgo de falta de capacidad y las condiciones que permiten recibir pedidos aunque AZ-a se detenga.",
      "explanation": "Evaluar por separado la concentración de carga y la detención de AZ permite comparar hasta dónde puede continuar la recepción en cada configuración."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "El equipo de operaciones considera una configuración que pueda afrontar la concentración de pedidos durante una venta y seguir aceptándolos aunque AZ-a se detenga. Elija dos afirmaciones incorrectas para este requisito.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Pilar de fiabilidad",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Distinguir entre carga y fallos",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
