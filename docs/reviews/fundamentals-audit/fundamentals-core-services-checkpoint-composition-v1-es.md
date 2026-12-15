## fundamentals.core-services.checkpoint.composition.v1
- locale: es
- revision: 2
- correct: B,C
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: a7f91faad48b7b5c25282483b54e59a7152af6827736f5e83bfdb03b877724e0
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
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "Un equipo de desarrollo de comercio electrónico está diseñando funciones para almacenar y transformar imágenes de productos y para que el personal busque pedidos. Elija dos formas adecuadas de dividir las responsabilidades del almacenamiento de imágenes y las búsquedas de pedidos, respectivamente.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Asignar el almacenamiento de imágenes a objetos de S3",
      "explanation": "Las imágenes se pueden almacenar y recuperar mediante una clave."
    },
    {
      "id": "C",
      "text": "Comparar la búsqueda de pedidos con los requisitos de RDS o DynamoDB",
      "explanation": "Usar las características de búsqueda como entrada para seleccionar la base de datos."
    },
    {
      "id": "A",
      "text": "Concentrar todos los requisitos en archivos administrados manualmente en EBS",
      "explanation": "Esto ignora la diferencia entre los formatos de almacenamiento y las consultas."
    },
    {
      "id": "D",
      "text": "Realizar la transformación de imágenes únicamente con la función de búsqueda de la base de datos",
      "explanation": "La transformación es responsabilidad del procesamiento informático."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Combinación: descomponer los requisitos en responsabilidades",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
