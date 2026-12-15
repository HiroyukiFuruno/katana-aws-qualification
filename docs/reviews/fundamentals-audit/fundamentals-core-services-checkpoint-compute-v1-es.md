## fundamentals.core-services.checkpoint.compute.v1
- locale: es
- revision: 2
- correct: D
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: 8e79da0429f7bfb093d7a9444eb392d1c1d6d1ba670b39470ba3a13b2a19a70f
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "Un desarrollador necesita ejecutar una transformación breve únicamente cuando llega un archivo a S3. Elija una forma de ejecutarla sin que el equipo administre el sistema operativo.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Ejecutar Lambda en respuesta a un evento de S3",
      "explanation": "Esto permite realizar procesamiento basado en eventos sin administrar el sistema operativo de un servidor."
    },
    {
      "id": "A",
      "text": "Iniciar sesión manualmente en EC2 y ejecutarla",
      "explanation": "La operación manual del sistema operativo no cumple los requisitos."
    },
    {
      "id": "B",
      "text": "Usar S3 como entorno de ejecución",
      "explanation": "S3 es un servicio de almacenamiento."
    },
    {
      "id": "C",
      "text": "Guardar comandos en DynamoDB",
      "explanation": "DynamoDB no es un entorno de ejecución de comandos."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda con Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Cómputo: quién administra el entorno de ejecución",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
