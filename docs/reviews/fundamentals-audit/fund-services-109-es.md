## fund-services-109
- locale: es
- revision: 3
- correct: A,E
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: aa164dd428633350f1e9249264e2b2431c45410f413fd2414a56c89f54a1a7ac
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Almacenar las fotos originales en una política de IAM.",
      "explanation": "Una política de IAM define los permisos de acceso."
    },
    {
      "id": "B",
      "text": "Almacenar las fotos originales en S3.",
      "explanation": "Las fotos se pueden almacenar como objetos."
    },
    {
      "id": "C",
      "text": "Comparar una transformación de Lambda activada por un evento de llegada.",
      "explanation": "Es adecuada para un procesamiento breve y orientado a eventos."
    },
    {
      "id": "D",
      "text": "Elegir la base de datos según los requisitos de búsqueda de las publicaciones.",
      "explanation": "Comparar el método de búsqueda y los requisitos de coherencia."
    },
    {
      "id": "E",
      "text": "Ejecutar un servicio residente del sistema operativo usando únicamente S3.",
      "explanation": "S3 no es un entorno de ejecución de cómputo."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "El equipo de desarrollo de una aplicación para compartir fotos almacena las fotos publicadas, crea miniaturas cuando las recibe y permite a los usuarios buscar sus publicaciones. Elija dos opciones incorrectas en cuanto a la división del procesamiento en AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Descripción general de los servicios de almacenamiento de AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Combinación: desglosar los requisitos por responsabilidad",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
