## fundamentals.core-services.checkpoint.database.v1
- locale: es
- revision: 2
- correct: B
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: 9ec49dd4961dee01da58c14b4650256901da7512174ee600c196fe5b937a369c
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 固定キー中心で結合/複数行トランザクションが不要ならDynamoDBを比較する。顧客ID・日時検索、結合、同時更新の条件ではBが第一候補になる。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "Un desarrollador busca pedidos por ID de cliente y fecha, y combina varias tablas. Se necesitan transacciones para actualizar simultáneamente los pedidos y sus detalles. Elija un servicio que deba considerarse primero.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Considerar RDS y verificar los requisitos relacionales",
      "explanation": "Las combinaciones y las transacciones son los criterios de comparación."
    },
    {
      "id": "A",
      "text": "Elegir siempre DynamoDB sin revisar los requisitos",
      "explanation": "Elija DynamoDB después de verificar el diseño de las claves."
    },
    {
      "id": "C",
      "text": "Combinar usando únicamente nombres de archivo de S3",
      "explanation": "S3 no proporciona combinaciones relacionales."
    },
    {
      "id": "D",
      "text": "Usar EBS directamente como base de datos compartida entre varias AZ",
      "explanation": "EBS no proporciona funciones de consulta de bases de datos."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "Descripción general de los servicios de bases de datos de AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Base de datos: elegir según las consultas",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
