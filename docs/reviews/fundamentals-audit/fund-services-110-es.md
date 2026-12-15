## fund-services-110
- locale: es
- revision: 3
- correct: C,D
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: 24cce0addd1ea2227325cebb4a6449f5a01d2c3f3191bf65cb67f582cbe3f56b
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Organizar quién procesa qué y cuándo.",
      "explanation": "Esto proporciona los elementos para decidir el método de ejecución."
    },
    {
      "id": "B",
      "text": "Comprobar la forma de los datos y el método de búsqueda.",
      "explanation": "Esto es necesario para seleccionar el almacenamiento y la base de datos."
    },
    {
      "id": "C",
      "text": "Elegir primero los servicios conocidos y adaptarles los requisitos después.",
      "explanation": "Desglosar y comparar primero los requisitos."
    },
    {
      "id": "D",
      "text": "Asignar siempre todas las responsabilidades a un único servicio.",
      "explanation": "Considerar la combinación de servicios por responsabilidad."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "El equipo de desarrollo del servicio de entregas almacena las imágenes recibidas de los repartidores y crea una función para buscar el historial de entregas mediante el número de seguimiento. Elija dos opciones incorrectas como pasos para seleccionar servicios de AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "Combinación: desglosar los requisitos por responsabilidad",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
