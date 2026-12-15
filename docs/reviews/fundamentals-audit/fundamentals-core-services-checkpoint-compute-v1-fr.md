## fundamentals.core-services.checkpoint.compute.v1
- locale: fr
- revision: 2
- correct: D
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: 3fef9224de72fe3d8007cff0893bf502cc18c757040b8efae6ce6df0a161334a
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
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "Un développeur doit exécuter une courte transformation uniquement lorsqu’un fichier arrive dans S3. Choisissez une méthode pour l’exécuter sans que l’équipe gère le système d’exploitation.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Exécuter Lambda en réponse à un événement S3",
      "explanation": "Cela permet un traitement événementiel sans gérer le système d’exploitation d’un serveur."
    },
    {
      "id": "A",
      "text": "Se connecter manuellement à EC2 et l’exécuter",
      "explanation": "L’exploitation manuelle du système d’exploitation ne répond pas aux exigences."
    },
    {
      "id": "B",
      "text": "Utiliser S3 comme environnement d’exécution",
      "explanation": "S3 est un service de stockage."
    },
    {
      "id": "C",
      "text": "Enregistrer des commandes dans DynamoDB",
      "explanation": "DynamoDB n’est pas un environnement d’exécution de commandes."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda avec Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Calcul : qui gère l’environnement d’exécution",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
