## fund-cloud-101
- locale: es
- revision: 2
- correct: A
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: afca57d44020b157d8b1a0367d55b5394f091d31b110df14d407e5a23cb4a7e6
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Solicitar recursos informáticos cuando sea necesario y ajustar la capacidad según el uso.",
      "explanation": "Los recursos bajo demanda se utilizan cuando es necesario y se ajustan según el uso real."
    },
    {
      "id": "B",
      "text": "Fijar desde el principio el número máximo de instancias previsto para dentro de varios años.",
      "explanation": "Fijar el máximo no permite ajustar la capacidad según el uso."
    },
    {
      "id": "C",
      "text": "Cambiar al tamaño máximo sin medir el uso.",
      "explanation": "Sin mediciones, no se pueden determinar el rendimiento necesario ni los costes innecesarios."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "El equipo de contabilidad está trasladando a la nube una tarea de agregación interna cuya demanda de cómputo aumenta únicamente a final de mes. Elija una opción que corresponda a la política de usar recursos informáticos solo cuando sea necesario y ajustar la capacidad según el uso real.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Uso bajo demanda",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
