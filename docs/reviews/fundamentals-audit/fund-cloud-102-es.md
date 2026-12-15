## fund-cloud-102
- locale: es
- revision: 3
- correct: B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 56488df24064684d003607851f846310075c835ff4a49ed24ba19bfc17f17753
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Comprobar el coste de los discos y datos almacenados que se conservaron.",
      "explanation": "Aunque se detenga el cómputo, pueden seguir existiendo costes de los recursos de almacenamiento."
    },
    {
      "id": "B",
      "text": "Como se detuvo la instancia, el volumen EBS conservado tampoco genera ningún coste.",
      "explanation": "El coste de uso de una instancia EC2 bajo demanda deja de generarse al detenerla, pero el volumen EBS conservado sigue generando costes."
    },
    {
      "id": "C",
      "text": "Separar los datos necesarios para reanudar el proceso de los recursos innecesarios.",
      "explanation": "Hay que confirmar el propósito de la conservación y organizar los requisitos de coste y reanudación."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "El responsable de operaciones detuvo una instancia EC2 bajo demanda para un proceso nocturno por lotes. Conserva el volumen EBS que contiene los datos de resultados para reanudarlo más adelante. Elija la afirmación incorrecta sobre los costes después de detenerla y la gestión de recursos para prepararse para la reanudación.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Costes que permanecen después de detenerse",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
